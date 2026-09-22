package pe.armatupc.backend.scraper.buildcores.service.impl;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Service;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.support.TransactionTemplate;

import pe.armatupc.backend.catalog.entity.Brand;
import pe.armatupc.backend.catalog.entity.Category;
import pe.armatupc.backend.catalog.entity.Product;

import pe.armatupc.backend.catalog.repository.BrandRepository;
import pe.armatupc.backend.catalog.repository.CategoryRepository;
import pe.armatupc.backend.catalog.repository.ProductRepository;

import pe.armatupc.backend.scraper.buildcores.BuildCoresClient;
import pe.armatupc.backend.scraper.buildcores.dto.BuildCoresMotherboardData;
import pe.armatupc.backend.scraper.buildcores.mapper.BuildCoresMotherboardMapper;
import pe.armatupc.backend.scraper.buildcores.model.BuildCoresCategory;
import pe.armatupc.backend.scraper.buildcores.service.BuildCoresImporter;

import java.util.List;
import java.util.Locale;

@Service
@Slf4j
public class BuildCoresImporterImpl implements BuildCoresImporter {

        private final ObjectMapper objectMapper;

        private final ProductRepository productRepository;
        private final BrandRepository brandRepository;
        private final CategoryRepository categoryRepository;

        private final BuildCoresMotherboardMapper motherboardMapper;

        private final BuildCoresClient buildCoresClient;

        private final TransactionTemplate transactionTemplate;

        public BuildCoresImporterImpl(
                        ObjectMapper objectMapper,
                        ProductRepository productRepository,
                        BrandRepository brandRepository,
                        CategoryRepository categoryRepository,
                        BuildCoresMotherboardMapper motherboardMapper,
                        BuildCoresClient buildCoresClient,
                        PlatformTransactionManager transactionManager) {

                this.objectMapper = objectMapper;
                this.productRepository = productRepository;
                this.brandRepository = brandRepository;
                this.categoryRepository = categoryRepository;
                this.motherboardMapper = motherboardMapper;
                this.buildCoresClient = buildCoresClient;

                this.transactionTemplate = new TransactionTemplate(transactionManager);
        }

        // ================================================================
        // COMPATIBILIDAD CON EL MÉTODO ANTERIOR
        // ================================================================

        @Override
        public int importMotherboards() {
                return importCategory(BuildCoresCategory.MOTHERBOARD);
        }

        // ================================================================
        // IMPORTACIÓN GENÉRICA POR CATEGORÍA
        // ================================================================

        @Override
        public int importCategory(BuildCoresCategory category) {

                int imported = 0;
                int created = 0;
                int updated = 0;
                int skipped = 0;
                int errors = 0;

                log.info("========================================================");
                log.info("[BUILDCORES] INICIANDO IMPORTACIÓN");
                log.info("[BUILDCORES] Fuente: GitHub");
                log.info("[BUILDCORES] Repositorio: buildcores/buildcores-open-db");
                log.info(
                                "[BUILDCORES] Categoría: {}",
                                category.getDisplayName());
                log.info(
                                "[BUILDCORES] Directorio: {}",
                                category.getDirectory());
                log.info("========================================================");

                /*
                 * ========================================================
                 * OBTENER LISTA DE PRODUCTOS DESDE GITHUB
                 * ========================================================
                 */

                List<JsonNode> files;

                try {

                        files = buildCoresClient.getCategoryFiles(
                                        category.getDisplayName());

                        log.info(
                                        "[BUILDCORES] Productos encontrados en GitHub: {}",
                                        files.size());

                } catch (Exception e) {

                        log.error(
                                        "[BUILDCORES] ERROR_LEYENDO_GITHUB | Categoría: {}",
                                        category.getDisplayName(),
                                        e);

                        throw new RuntimeException(
                                        "Error importando categoría desde BuildCores: "
                                                        + category.getDisplayName(),
                                        e);
                }

                /*
                 * ========================================================
                 * PROCESAR CADA JSON
                 *
                 * CADA PRODUCTO TIENE SU PROPIA TRANSACCIÓN.
                 *
                 * Esto evita que un error en un producto contamine
                 * la transacción de los siguientes productos.
                 * ========================================================
                 */

                for (JsonNode file : files) {

                        String fileName = file.path("name").asText();

                        try {

                                /*
                                 * ====================================================
                                 * DOWNLOAD URL
                                 * ====================================================
                                 */

                                String downloadUrl = file.path("download_url").asText();

                                if (downloadUrl == null
                                                || downloadUrl.isBlank()) {

                                        log.warn(
                                                        "[BUILDCORES] SKIP_SIN_DOWNLOAD_URL: {}",
                                                        fileName);

                                        skipped++;
                                        continue;
                                }

                                /*
                                 * ====================================================
                                 * DESCARGAR JSON
                                 * ====================================================
                                 */

                                JsonNode json = buildCoresClient.downloadJson(
                                                downloadUrl);

                                /*
                                 * ====================================================
                                 * VALIDAR METADATA
                                 * ====================================================
                                 */

                                JsonNode metadata = json.path("metadata");

                                if (metadata.isMissingNode()
                                                || metadata.isNull()) {

                                        log.warn(
                                                        "[BUILDCORES] SKIP_SIN_METADATA: {}",
                                                        fileName);

                                        skipped++;
                                        continue;
                                }

                                /*
                                 * ====================================================
                                 * NOMBRE
                                 * ====================================================
                                 */

                                String name = metadata.path("name")
                                                .asText(null);

                                if (name == null
                                                || name.isBlank()) {

                                        log.warn(
                                                        "[BUILDCORES] SKIP_SIN_NOMBRE: {}",
                                                        fileName);

                                        skipped++;
                                        continue;
                                }

                                /*
                                 * ====================================================
                                 * SKU / MPN
                                 *
                                 * SOLO aceptamos:
                                 *
                                 * identifiers[].type = "mpn"
                                 *
                                 * NO utilizamos metadata.part_numbers
                                 * como fallback.
                                 * ====================================================
                                 */

                                String sku = extractSku(json);

                                if (sku == null
                                                || sku.isBlank()) {

                                        log.warn(
                                                        "[BUILDCORES] SKIP_SIN_MPN | Nombre: {} | Archivo: {}",
                                                        name,
                                                        fileName);

                                        skipped++;
                                        continue;
                                }

                                String normalizedSku = normalizeSku(sku);

                                /*
                                 * ====================================================
                                 * BRAND
                                 * ====================================================
                                 */

                                String brandName = extractBrand(json);

                                if (brandName == null
                                                || brandName.isBlank()) {

                                        log.warn(
                                                        "[BUILDCORES] SKIP_SIN_BRAND | Nombre: {} | SKU: {}",
                                                        name,
                                                        normalizedSku);

                                        skipped++;
                                        continue;
                                }

                                /*
                                 * ====================================================
                                 * TRANSACCIÓN INDEPENDIENTE
                                 * ====================================================
                                 */

                                ImportResult result = transactionTemplate.execute(
                                                status -> processProduct(
                                                                json,
                                                                name,
                                                                normalizedSku,
                                                                brandName,
                                                                category));

                                /*
                                 * ====================================================
                                 * PROCESAR RESULTADO
                                 * ====================================================
                                 */

                                if (result == null) {

                                        errors++;

                                        log.error(
                                                        "[BUILDCORES] ERROR_TRANSACCION_NULL | Archivo: {}",
                                                        fileName);

                                        continue;
                                }

                                switch (result) {

                                        case CREATED -> {
                                                imported++;
                                                created++;
                                        }

                                        case UPDATED -> {
                                                imported++;
                                                updated++;
                                        }

                                        case SKIPPED -> {
                                                skipped++;
                                        }

                                        case ERROR -> {
                                                errors++;
                                        }
                                }

                        } catch (Exception e) {

                                /*
                                 * ====================================================
                                 * IMPORTANTE
                                 *
                                 * Si falla un producto, NO detenemos todo
                                 * el proceso.
                                 *
                                 * El siguiente producto tendrá una nueva
                                 * transacción.
                                 * ====================================================
                                 */

                                errors++;

                                log.error(
                                                "[BUILDCORES] ERROR_PROCESANDO: {}",
                                                fileName,
                                                e);
                        }
                }

                /*
                 * ========================================================
                 * RESUMEN
                 * ========================================================
                 */

                log.info("========================================================");
                log.info("[BUILDCORES] RESUMEN");
                log.info(
                                "[BUILDCORES] Categoría: {}",
                                category.getDisplayName());
                log.info(
                                "[BUILDCORES] Encontrados: {}",
                                files.size());
                log.info(
                                "[BUILDCORES] Importados: {}",
                                imported);
                log.info(
                                "[BUILDCORES] Creados: {}",
                                created);
                log.info(
                                "[BUILDCORES] Actualizados: {}",
                                updated);
                log.info(
                                "[BUILDCORES] Omitidos: {}",
                                skipped);
                log.info(
                                "[BUILDCORES] Errores: {}",
                                errors);
                log.info("========================================================");

                return imported;
        }

        // ================================================================
        // PROCESAR PRODUCTO
        // ================================================================

        private ImportResult processProduct(
                        JsonNode json,
                        String name,
                        String normalizedSku,
                        String brandName,
                        BuildCoresCategory buildCoresCategory) {

                /*
                 * ========================================================
                 * CATEGORY
                 * ========================================================
                 */

                Category category = findCategory(
                                buildCoresCategory.getDisplayName());

                /*
                 * ========================================================
                 * BRAND
                 * ========================================================
                 */

                Brand brand = findOrCreateBrand(brandName);

                /*
                 * ========================================================
                 * BUSCAR PRODUCTO EXISTENTE POR SKU
                 * ========================================================
                 */

                Product product = productRepository
                                .findBySku(normalizedSku)
                                .orElse(null);

                boolean isNew = product == null;

                /*
                 * ========================================================
                 * CREAR PRODUCTO
                 * ========================================================
                 */

                if (isNew) {

                        product = new Product();

                        product.setActive(true);
                }

                /*
                 * ========================================================
                 * PRODUCT INFORMATION
                 * ========================================================
                 */

                String normalizedName = normalizeProductName(name);

                product.setName(
                                normalizedName);

                /*
                 * Conservamos el nombre completo de BuildCores
                 * en description.
                 */
                product.setDescription(
                                name.trim());

                product.setSku(
                                normalizedSku);

                /*
                 * ========================================================
                 * SLUG
                 * ========================================================
                 */

                product.setSlug(
                                generateUniqueSlug(
                                                name,
                                                product.getId()));

                /*
                 * ========================================================
                 * BRAND
                 * ========================================================
                 */

                product.setBrand(
                                brand);

                /*
                 * ========================================================
                 * CATEGORY
                 * ========================================================
                 */

                product.setCategory(
                                category);

                /*
                 * ========================================================
                 * SPECIFICATIONS
                 *
                 * Actualmente solo Motherboard tiene mapper.
                 *
                 * Las demás categorías tendrán su mapper propio
                 * cuando las implementemos.
                 * ========================================================
                 */

                if (buildCoresCategory == BuildCoresCategory.MOTHERBOARD) {

                        try {

                                BuildCoresMotherboardData data = objectMapper.treeToValue(
                                                json,
                                                BuildCoresMotherboardData.class);

                                product.setSpecifications(
                                                motherboardMapper.toSpecifications(
                                                                data));

                        } catch (Exception e) {

                                log.warn(
                                                "[BUILDCORES] ERROR_MAPPER_MOTHERBOARD | SKU: {}",
                                                normalizedSku,
                                                e);
                        }
                }

                /*
                 * ========================================================
                 * GUARDAR
                 *
                 * saveAndFlush permite detectar inmediatamente
                 * cualquier error de constraint dentro de ESTA
                 * transacción.
                 * ========================================================
                 */

                productRepository.saveAndFlush(
                                product);

                /*
                 * ========================================================
                 * LOG
                 * ========================================================
                 */

                log.info(
                                "[BUILDCORES] {} | Categoría: {} | Nombre: {} | SKU: {} | Brand: {}",
                                isNew
                                                ? "CREATED"
                                                : "UPDATED",
                                category.getName(),
                                product.getName(),
                                product.getSku(),
                                brand.getName());

                return isNew
                                ? ImportResult.CREATED
                                : ImportResult.UPDATED;
        }

        // ================================================================
        // SKU / MPN
        // ================================================================

        private String extractSku(
                        JsonNode json) {

                /*
                 * ========================================================
                 * SOLO aceptamos:
                 *
                 * identifiers[].type = "mpn"
                 * ========================================================
                 */

                JsonNode identifiers = json.path("identifiers")
                                .path("identifiers");

                if (!identifiers.isArray()) {
                        return null;
                }

                for (JsonNode identifier : identifiers) {

                        if (identifier == null
                                        || identifier.isNull()) {
                                continue;
                        }

                        String type = identifier.path("type")
                                        .asText(null);

                        if (type == null
                                        || !"mpn".equalsIgnoreCase(type)) {
                                continue;
                        }

                        String value = identifier.path("value")
                                        .asText(null);

                        if (value == null
                                        || value.isBlank()) {
                                continue;
                        }

                        return value.trim();
                }

                return null;
        }

        private String normalizeSku(
                        String sku) {

                if (sku == null
                                || sku.isBlank()) {

                        return null;
                }

                return sku
                                .trim()
                                .toUpperCase(Locale.ROOT);
        }

        // ================================================================
        // BRAND
        // ================================================================

        private String extractBrand(
                        JsonNode json) {

                JsonNode metadata = json.path("metadata");

                if (metadata.isMissingNode()
                                || metadata.isNull()) {

                        return null;
                }

                /*
                 * ========================================================
                 * Primero utilizamos manufacturer.
                 * ========================================================
                 */

                String manufacturer = metadata.path("manufacturer")
                                .asText(null);

                if (manufacturer != null
                                && !manufacturer.isBlank()) {

                        return normalizeBrandName(
                                        manufacturer);
                }

                /*
                 * ========================================================
                 * FALLBACK
                 *
                 * Utilizamos el primer elemento del nombre.
                 * ========================================================
                 */

                String name = metadata.path("name")
                                .asText(null);

                if (name == null
                                || name.isBlank()) {

                        return null;
                }

                String[] parts = name.trim()
                                .split("\\s+");

                if (parts.length == 0) {
                        return null;
                }

                return normalizeBrandName(
                                parts[0]);
        }

        private Brand findOrCreateBrand(
                        String brandName) {

                String normalizedName = normalizeBrandName(
                                brandName);

                String slug = generateSlug(
                                normalizedName);

                /*
                 * ========================================================
                 * BUSCAR POR SLUG
                 *
                 * Esto permite reutilizar marcas existentes como:
                 *
                 * ASROCK -> asrock
                 * ASUS -> asus
                 * MSI -> msi
                 * ========================================================
                 */

                return brandRepository
                                .findBySlug(slug)
                                .orElseGet(() -> {

                                        Brand brand = Brand.builder()
                                                        .name(normalizedName)
                                                        .slug(slug)
                                                        .active(true)
                                                        .build();

                                        /*
                                         * Flush inmediato.
                                         *
                                         * Si existe un conflicto UNIQUE, ocurre
                                         * dentro de la transacción de ESTE producto.
                                         */

                                        return brandRepository
                                                        .saveAndFlush(
                                                                        brand);
                                });
        }

        private String normalizeBrandName(
                        String brandName) {

                if (brandName == null
                                || brandName.isBlank()) {

                        return null;
                }

                String normalized = brandName.trim();

                if (normalized.equalsIgnoreCase("asus")) {
                        return "ASUS";
                }

                if (normalized.equalsIgnoreCase("asrock")) {
                        return "ASRock";
                }

                if (normalized.equalsIgnoreCase("gigabyte")) {
                        return "GIGABYTE";
                }

                if (normalized.equalsIgnoreCase("msi")) {
                        return "MSI";
                }

                if (normalized.equalsIgnoreCase("biostar")) {
                        return "BIOSTAR";
                }

                if (normalized.equalsIgnoreCase("evga")) {
                        return "EVGA";
                }

                return normalized;
        }

        // ================================================================
        // CATEGORY
        // ================================================================

        private Category findCategory(
                        String categoryName) {

                String slug = generateSlug(
                                categoryName);

                return categoryRepository
                                .findBySlug(slug)
                                .orElseThrow(
                                                () -> new IllegalStateException(
                                                                "Categoría no encontrada en ArmaTuPC: "
                                                                                + categoryName));
        }

        // ================================================================
        // PRODUCT NAME
        // ================================================================

        private String normalizeProductName(
                        String name) {

                if (name == null
                                || name.isBlank()) {

                        return "Producto sin nombre";
                }

                String normalized = name
                                .trim()
                                .replaceAll(
                                                "\\s+",
                                                " ");

                final int MAX_LENGTH = 100;

                if (normalized.length() <= MAX_LENGTH) {

                        return normalized;
                }

                /*
                 * Intentamos cortar en un espacio
                 * para no dejar palabras partidas.
                 */

                String truncated = normalized.substring(
                                0,
                                MAX_LENGTH);

                int lastSpace = truncated.lastIndexOf(
                                ' ');

                if (lastSpace > 0) {

                        truncated = truncated.substring(
                                        0,
                                        lastSpace);
                }

                return truncated.trim();
        }

        // ================================================================
        // SLUG
        // ================================================================

        private String generateUniqueSlug(
                        String name,
                        Long productId) {

                String baseSlug = generateSlug(name);

                /*
                 * La entidad Product tiene un límite
                 * de 100 caracteres para slug.
                 */

                final int MAX_SLUG_LENGTH = 100;

                if (baseSlug.length() > MAX_SLUG_LENGTH) {

                        baseSlug = baseSlug.substring(
                                        0,
                                        MAX_SLUG_LENGTH);

                        /*
                         * Evitamos terminar con "-"
                         */

                        baseSlug = baseSlug.replaceAll(
                                        "-+$",
                                        "");
                }

                String slug = baseSlug;

                int counter = 2;

                while (true) {

                        boolean exists;

                        if (productId == null) {

                                exists = productRepository
                                                .existsBySlug(
                                                                slug);

                        } else {

                                exists = productRepository
                                                .existsBySlugAndIdNot(
                                                                slug,
                                                                productId);
                        }

                        if (!exists) {
                                return slug;
                        }

                        /*
                         * Reservamos espacio para:
                         *
                         * -2
                         * -3
                         * -4
                         */

                        String suffix = "-" + counter;

                        int maxBaseLength = MAX_SLUG_LENGTH
                                        - suffix.length();

                        String uniqueBase = baseSlug;

                        if (uniqueBase.length() > maxBaseLength) {

                                uniqueBase = uniqueBase.substring(
                                                0,
                                                maxBaseLength);

                                uniqueBase = uniqueBase.replaceAll(
                                                "-+$",
                                                "");
                        }

                        slug = uniqueBase
                                        + suffix;

                        counter++;
                }
        }

        private String generateSlug(
                        String value) {

                if (value == null
                                || value.isBlank()) {

                        return null;
                }

                return value
                                .toLowerCase(Locale.ROOT)
                                .trim()
                                .replaceAll(
                                                "[^a-z0-9]+",
                                                "-")
                                .replaceAll(
                                                "(^-|-$)",
                                                "");
        }

        // ================================================================
        // RESULTADO
        // ================================================================

        private enum ImportResult {

                CREATED,

                UPDATED,

                SKIPPED,

                ERROR
        }
}