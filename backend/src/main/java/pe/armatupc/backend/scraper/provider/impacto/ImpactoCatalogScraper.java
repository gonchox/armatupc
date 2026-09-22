package pe.armatupc.backend.scraper.provider.impacto;

import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.LoadState;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.dto.ScrapedProductData;
import pe.armatupc.backend.scraper.provider.CatalogScraperProvider;
import pe.armatupc.backend.scraper.specification.MotherboardSpecificationNormalizer;
import pe.armatupc.backend.store.entity.Store;

import java.nio.file.Paths;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
public class ImpactoCatalogScraper
        implements CatalogScraperProvider {

    private static final String BASE_URL = "https://www.impacto.com.pe";

    private static final String SEARCH_URL = BASE_URL + "/search";

    private final PlaywrightFactory playwrightFactory;

    private final MotherboardSpecificationNormalizer motherboardSpecificationNormalizer = new MotherboardSpecificationNormalizer();

    // =========================================================
    // SUPPORTS
    // =========================================================

    @Override
    public boolean supports(Store store) {

        return store != null
                && "impacto".equalsIgnoreCase(
                        store.getSlug());
    }

    // =========================================================
    // SCRAPE CATALOG
    // =========================================================

    @Override
    public List<ScrapedProductData> scrapeCatalog(
            Store store) {

        /*
         * TEMPORALMENTE utilizamos una categoría fija
         * para probar el scraper.
         *
         * Más adelante las categorías serán dinámicas.
         */

        return scrapeCategory(
                "PLACAS MADRE");
    }

    // =========================================================
    // SCRAPE CATEGORY
    // =========================================================

    private List<ScrapedProductData> scrapeCategory(
            String category) {

        List<ScrapedProductData> products = new ArrayList<>();

        Browser browser = playwrightFactory.newBrowser();

        BrowserContext context = browser.newContext();

        Page page = context.newPage();

        page.setDefaultTimeout(30000);

        int processedProducts = 0;
        int failedProducts = 0;

        try {

            int currentPage = 1;

            while (true) {

                String url = buildSearchUrl(
                        category,
                        currentPage);

                log.info(
                        "========================================================");

                log.info(
                        "[IMPACTO] Página de catálogo: {}",
                        url);

                log.info(
                        "========================================================");

                // =================================================
                // 1. ABRIR CATEGORÍA
                // =================================================

                page.navigate(url);

                page.waitForLoadState(
                        LoadState.DOMCONTENTLOADED);

                log.info(
                        "[IMPACTO] Título de página: {}",
                        page.title());

                log.info(
                        "[IMPACTO] URL actual: {}",
                        page.url());

                /*
                 * Impacto utiliza renderizado dinámico.
                 *
                 * Esperamos unos segundos para permitir
                 * que las cards de productos aparezcan.
                 */

                page.waitForTimeout(3000);

                // =================================================
                // 2. BUSCAR PRODUCTOS
                // =================================================

                Locator productLinks = page.locator(
                        "a[href*='/producto/']");

                int count = productLinks.count();

                log.info(
                        "[IMPACTO] Enlaces de producto encontrados: {}",
                        count);

                // =================================================
                // SI NO ENCONTRAMOS PRODUCTOS
                // =================================================

                if (count == 0) {

                    log.warn(
                            "[IMPACTO] No se encontraron productos.");

                    log.warn(
                            "[IMPACTO] Guardando screenshot de diagnóstico...");

                    try {

                        page.screenshot(
                                new Page.ScreenshotOptions()
                                        .setPath(
                                                Paths.get(
                                                        "impacto-debug.png"))
                                        .setFullPage(true));

                        log.warn(
                                "[IMPACTO] Screenshot guardado como impacto-debug.png");

                    } catch (Exception screenshotException) {

                        log.error(
                                "[IMPACTO] No se pudo guardar el screenshot.",
                                screenshotException);
                    }

                    break;
                }

                // =================================================
                // 3. EXTRAER TODAS LAS URLS
                // =================================================

                List<String> productUrls = new ArrayList<>();

                for (int i = 0; i < count; i++) {

                    try {

                        String productUrl = productLinks
                                .nth(i)
                                .getAttribute(
                                        "href");

                        if (productUrl == null
                                || productUrl.isBlank()) {

                            continue;
                        }

                        productUrl = normalizeUrl(
                                productUrl);

                        /*
                         * Evitamos duplicados dentro
                         * de la misma página.
                         */

                        if (!productUrls.contains(
                                productUrl)) {

                            productUrls.add(
                                    productUrl);
                        }

                    } catch (Exception e) {

                        log.warn(
                                "[IMPACTO] No se pudo obtener URL del producto #{}",
                                i,
                                e);
                    }
                }

                log.info(
                        "[IMPACTO] URLs únicas encontradas: {}",
                        productUrls.size());

                // =================================================
                // MOSTRAR URLS EN LOG
                // =================================================

                for (String productUrl : productUrls) {

                    log.info(
                            "[IMPACTO] URL descubierta: {}",
                            productUrl);
                }

                // =================================================
                // 4. PROCESAR PRODUCTOS
                // =================================================

                for (String productUrl : productUrls) {

                    try {

                        ScrapedProductData product = scrapeProduct(
                                page,
                                productUrl);

                        if (product != null) {

                            products.add(
                                    product);

                            processedProducts++;

                            log.info(
                                    "[IMPACTO] Producto procesado correctamente: {}",
                                    product.name());

                        } else {

                            failedProducts++;

                            log.warn(
                                    "[IMPACTO] scrapeProduct devolvió null: {}",
                                    productUrl);
                        }

                    } catch (Exception e) {

                        failedProducts++;

                        log.error(
                                "[IMPACTO] Error procesando producto: {}",
                                productUrl,
                                e);
                    }
                }

                // =================================================
                // 5. ELIMINAR DUPLICADOS
                // =================================================

                products = removeDuplicateUrls(
                        products);

                /*
                 * TEMPORALMENTE solo procesamos
                 * la primera página.
                 */

                break;
            }

        } catch (Exception e) {

            log.error(
                    "[IMPACTO] Error general procesando catálogo.",
                    e);

            throw e;

        } finally {

            context.close();
        }

        // =========================================================
        // RESUMEN
        // =========================================================

        log.info(
                "========================================================");

        log.info(
                "[IMPACTO] RESUMEN DEL SCRAPER");

        log.info(
                "[IMPACTO] Productos procesados correctamente: {}",
                processedProducts);

        log.info(
                "[IMPACTO] Productos con error: {}",
                failedProducts);

        log.info(
                "[IMPACTO] Total final de productos: {}",
                products.size());

        log.info(
                "========================================================");

        return products;
    }

    // =========================================================
    // SCRAPE PRODUCT
    // =========================================================

    private ScrapedProductData scrapeProduct(
            Page page,
            String productUrl) {

        log.info(
                "--------------------------------------------------------");

        log.info(
                "[IMPACTO] Extrayendo producto: {}",
                productUrl);

        // =========================================================
        // NAVEGAR
        // =========================================================

        page.navigate(productUrl);

        page.waitForLoadState(
                LoadState.DOMCONTENTLOADED);

        /*
         * Damos tiempo al contenido dinámico
         * de la página individual.
         */

        page.waitForTimeout(1500);

        log.info(
                "[IMPACTO] URL actual del producto: {}",
                page.url());

        // =========================================================
        // MARCA
        // =========================================================

        String brand = null;

        Locator brandLocator = page.locator(
                "span.text-xs.text-gray-500.uppercase.font-bold.tracking-wide.block.mb-1");

        if (brandLocator.count() > 0) {

            brand = brandLocator
                    .first()
                    .innerText()
                    .trim();
        }

        log.info(
                "[IMPACTO] Marca: {}",
                brand);

        // =========================================================
        // DESCRIPCIÓN
        // =========================================================

        String description = null;

        Locator titleLocator = page.locator("h1")
                .first();

        if (titleLocator.count() > 0) {

            description = titleLocator
                    .innerText()
                    .trim();
        }

        log.info(
                "[IMPACTO] Descripción: {}",
                description);

        // =========================================================
        // IMAGEN
        // =========================================================

        String imageUrl = null;

        Locator imageLocator = page.locator(
                "img[alt='Producto']")
                .first();

        if (imageLocator.count() > 0) {

            imageUrl = imageLocator.getAttribute(
                    "src");
        }

        log.info(
                "[IMPACTO] Imagen: {}",
                imageUrl);

        // =========================================================
        // ESPECIFICACIONES CRUDAS
        // =========================================================

        Map<String, String> rawSpecifications = extractRawSpecifications(page);

        log.info(
                "[IMPACTO] Especificaciones RAW: {}",
                rawSpecifications);

        // =========================================================
        // NORMALIZAR ESPECIFICACIONES
        // =========================================================

        Map<String, Object> specifications = motherboardSpecificationNormalizer
                .normalize(
                        rawSpecifications);

        log.info(
                "[IMPACTO] Especificaciones normalizadas: {}",
                specifications);

        // =========================================================
        // MODELO
        // =========================================================

        String model = getSpecificationIgnoreCase(
                rawSpecifications,
                "Modelo");

        log.info(
                "[IMPACTO] Modelo: {}",
                model);

        // =========================================================
        // SKU / NÚMERO DE PARTE
        // =========================================================

        String sku = getSpecificationIgnoreCase(
                rawSpecifications,
                "Número de Parte");

        log.info(
                "[IMPACTO] SKU / Número de Parte: {}",
                sku);

        // =========================================================
        // NAME
        // =========================================================

        String name = buildProductName(
                brand,
                model,
                description);

        log.info(
                "[IMPACTO] Nombre normalizado: {}",
                name);

        // =========================================================
        // RESULTADO
        // =========================================================

        return ScrapedProductData.builder()
                .name(name)
                .sku(sku)
                .brand(brand)
                .category("MOTHERBOARD")
                .imageUrl(imageUrl)
                .thumbnailUrl(imageUrl)
                .description(description)
                .specifications(specifications)
                .productUrl(productUrl)
                .storeSku(sku)

                /*
                 * Precio, stock y disponibilidad
                 * todavía se conectarán con
                 * ImpactoScraper.
                 */
                .price(null)
                .currency(null)
                .stock(null)
                .available(null)

                .build();
    }

    // =========================================================
    // BUILD PRODUCT NAME
    // =========================================================

    private String buildProductName(
            String brand,
            String model,
            String description) {

        /*
         * Primera opción:
         *
         * BRAND + MODEL
         *
         * ASUS + PRIME H610M-K
         *
         * =
         *
         * ASUS PRIME H610M-K
         */

        if (brand != null
                && !brand.isBlank()
                && model != null
                && !model.isBlank()) {

            return brand.trim()
                    + " "
                    + model.trim();
        }

        /*
         * Fallback:
         *
         * Si no tenemos Modelo,
         * usamos el H1 completo.
         */

        if (description != null
                && !description.isBlank()) {

            return description.trim();
        }

        return null;
    }

    // =========================================================
    // GET SPECIFICATION IGNORE CASE
    // =========================================================

    private String getSpecificationIgnoreCase(
            Map<String, String> specifications,
            String targetKey) {

        if (specifications == null
                || specifications.isEmpty()) {

            return null;
        }

        String normalizedTarget = normalizeKey(targetKey);

        for (Map.Entry<String, String> entry : specifications.entrySet()) {

            if (entry.getKey() == null) {
                continue;
            }

            String normalizedCurrent = normalizeKey(
                    entry.getKey());

            if (normalizedCurrent.equals(
                    normalizedTarget)) {

                String value = entry.getValue();

                if (value == null
                        || value.isBlank()) {

                    return null;
                }

                return value.trim();
            }
        }

        return null;
    }

    // =========================================================
    // NORMALIZE KEY
    // =========================================================

    private String normalizeKey(
            String value) {

        if (value == null) {
            return "";
        }

        return Normalizer
                .normalize(
                        value,
                        Normalizer.Form.NFD)
                .replaceAll(
                        "\\p{M}",
                        "")
                .trim()
                .toLowerCase();
    }

    // =========================================================
    // EXTRACT RAW SPECIFICATIONS
    // =========================================================

    private Map<String, String> extractRawSpecifications(
            Page page) {

        Map<String, String> specifications = new LinkedHashMap<>();

        Locator rows = page.locator(
                "table tbody tr");

        int rowCount = rows.count();

        log.info(
                "[IMPACTO] Filas de especificaciones encontradas: {}",
                rowCount);

        for (int i = 0; i < rowCount; i++) {

            try {

                Locator row = rows.nth(i);

                Locator keyLocator = row.locator("th");

                Locator valueLocator = row.locator("td");

                if (keyLocator.count() == 0
                        || valueLocator.count() == 0) {

                    continue;
                }

                String key = keyLocator
                        .innerText()
                        .trim();

                String value = valueLocator
                        .innerText()
                        .trim();

                if (key.isBlank()
                        || value.isBlank()) {

                    continue;
                }

                /*
                 * MARCA no se guarda como
                 * specification porque ya
                 * tenemos brand.
                 */

                if (key.equalsIgnoreCase(
                        "MARCA")) {

                    continue;
                }

                specifications.put(
                        key,
                        value);

            } catch (Exception e) {

                log.warn(
                        "[IMPACTO] Error leyendo fila de especificación #{}",
                        i,
                        e);
            }
        }

        return specifications;
    }

    // =========================================================
    // BUILD SEARCH URL
    // =========================================================

    private String buildSearchUrl(
            String category,
            int page) {

        return SEARCH_URL
                + "?category="
                + encodeCategory(category)
                + "&page="
                + page;
    }

    // =========================================================
    // NORMALIZE URL
    // =========================================================

    private String normalizeUrl(
            String url) {

        if (url.startsWith("http://")
                || url.startsWith("https://")) {

            return url;
        }

        if (url.startsWith("/")) {

            return BASE_URL + url;
        }

        return BASE_URL
                + "/"
                + url;
    }

    // =========================================================
    // CATEGORY ENCODING
    // =========================================================

    private String encodeCategory(
            String category) {

        return category
                .trim()
                .replace(
                        " ",
                        "%20");
    }

    // =========================================================
    // REMOVE DUPLICATES
    // =========================================================

    private List<ScrapedProductData> removeDuplicateUrls(
            List<ScrapedProductData> products) {

        List<ScrapedProductData> unique = new ArrayList<>();

        List<String> urls = new ArrayList<>();

        for (ScrapedProductData product : products) {

            if (product.productUrl() == null) {
                continue;
            }

            if (!urls.contains(
                    product.productUrl())) {

                urls.add(
                        product.productUrl());

                unique.add(
                        product);
            }
        }

        return unique;
    }
}