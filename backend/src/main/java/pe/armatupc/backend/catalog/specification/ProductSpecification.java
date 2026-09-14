package pe.armatupc.backend.catalog.specification;

import org.springframework.data.jpa.domain.Specification;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.store.entity.Listing;

import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Subquery;

import org.hibernate.query.criteria.JpaExpression;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public final class ProductSpecification {

    private ProductSpecification() {
    }

    // =========================================================
    // BÚSQUEDA GENERAL
    // =========================================================

    public static Specification<Product> hasSearchQuery(String query) {

        return (root, queryBuilder, cb) -> {

            if (query == null || query.isBlank()) {
                return null;
            }

            String normalizedQuery = query
                    .trim()
                    .toLowerCase(Locale.ROOT);

            String[] terms = normalizedQuery.split("\\s+");

            /*
             * =====================================================
             * CONVERSIÓN DE JSONB A TEXT
             * =====================================================
             *
             * Permite buscar dentro de specifications sin aplicar
             * LOWER directamente sobre una columna JSONB.
             */
            @SuppressWarnings("unchecked")
            JpaExpression<String> specificationsText = ((JpaExpression<?>) root.get("specifications"))
                    .cast(String.class);

            var specificationsLower = cb.lower(specificationsText);

            /*
             * =====================================================
             * DETECTAR CATEGORÍA
             * =====================================================
             *
             * SearchProductsTool normalmente genera consultas como:
             *
             * CPU Ryzen 5
             * GPU RTX 5070
             * RAM DDR5
             * MOTHERBOARD AM5
             * PSU 750W
             * CASE ATX
             * REFRIGERACION CPU AM5
             *
             * La categoría se busca exclusivamente en category.name.
             *
             * Los demás términos se buscan en:
             *
             * - nombre
             * - SKU
             * - marca
             * - specifications
             */

            String category = detectCategory(normalizedQuery);

            String remainingQuery = removeCategory(normalizedQuery, category);

            /*
             * =====================================================
             * PREDICADOS
             * =====================================================
             */

            List<jakarta.persistence.criteria.Predicate> predicates = new ArrayList<>();

            /*
             * -----------------------------------------------------
             * CATEGORÍA
             * -----------------------------------------------------
             */

            if (category != null) {

                predicates.add(
                        cb.like(
                                cb.lower(
                                        root.get("category").get("name")),
                                "%" + category.toLowerCase(Locale.ROOT) + "%"));
            }

            /*
             * -----------------------------------------------------
             * TÉRMINOS RESTANTES
             * -----------------------------------------------------
             */

            if (!remainingQuery.isBlank()) {

                String[] remainingTerms = remainingQuery.split("\\s+");

                for (String term : remainingTerms) {

                    if (term.isBlank()) {
                        continue;
                    }

                    String search = "%" + term + "%";

                    /*
                     * =================================================
                     * CAMPOS DIRECTOS
                     * =================================================
                     */

                    var directSearch = cb.or(

                            cb.like(
                                    cb.lower(root.get("name")),
                                    search),

                            cb.like(
                                    cb.lower(root.get("sku")),
                                    search),

                            cb.like(
                                    cb.lower(
                                            root.get("brand").get("name")),
                                    search),

                            cb.like(
                                    cb.lower(
                                            root.get("description")),
                                    search));

                    /*
                     * =================================================
                     * ESPECIFICACIONES
                     * =================================================
                     */

                    var specificationSearch = cb.like(
                            specificationsLower,
                            search);

                    /*
                     * =================================================
                     * TÉRMINO
                     * =================================================
                     *
                     * El término puede aparecer en cualquiera de
                     * los campos relevantes.
                     */

                    predicates.add(
                            cb.or(
                                    directSearch,
                                    specificationSearch));
                }
            }

            /*
             * =====================================================
             * RESULTADO
             * =====================================================
             */

            if (predicates.isEmpty()) {
                return null;
            }

            return cb.and(
                    predicates.toArray(
                            new jakarta.persistence.criteria.Predicate[0]));
        };
    }

    // =========================================================
    // DETECTAR CATEGORÍA
    // =========================================================

    private static String detectCategory(String query) {

        /*
         * Orden importante:
         *
         * "REFRIGERACION CPU" debe detectarse antes que "CPU".
         */

        if (containsAny(
                query,
                "refrigeracion cpu",
                "refrigeración cpu")) {

            return "REFRIGERACION CPU";
        }

        if (containsAny(
                query,
                "motherboard",
                "motherboards",
                "placa madre",
                "placas madre",
                "placa base")) {

            return "MOTHERBOARD";
        }

        if (containsAny(
                query,
                "procesador",
                "procesadores",
                "microprocesador",
                "microprocesadores",
                "cpu")) {

            return "CPU";
        }

        if (containsAny(
                query,
                "tarjeta grafica",
                "tarjetas graficas",
                "tarjeta gráfica",
                "tarjetas gráficas",
                "grafica",
                "gráfica",
                "graficas",
                "gráficas",
                "gpu")) {

            return "GPU";
        }

        if (containsAny(
                query,
                "memoria ram",
                "memorias ram",
                "memoria",
                "memorias",
                "ram")) {

            return "RAM";
        }

        if (containsAny(
                query,
                "unidad de almacenamiento",
                "unidades de almacenamiento",
                "almacenamiento",
                "almacenamientos",
                "ssd",
                "ssds",
                "hdd",
                "hdds",
                "disco",
                "discos")) {

            return "ALMACENAMIENTO";
        }

        if (containsAny(
                query,
                "fuente de poder",
                "fuente de alimentación",
                "fuente de alimentacion",
                "fuente",
                "fuentes",
                "psu")) {

            return "PSU";
        }

        if (containsAny(
                query,
                "gabinete",
                "gabinetes",
                "torre",
                "chasis",
                "case",
                "cases")) {

            return "CASE";
        }

        if (containsAny(
                query,
                "refrigeracion",
                "refrigeración",
                "cooler",
                "coolers",
                "disipador",
                "disipadores",
                "enfriamiento")) {

            return "REFRIGERACION CPU";
        }

        if (containsAny(
                query,
                "monitor",
                "monitores",
                "pantalla",
                "pantallas")) {

            return "MONITOR";
        }

        if (containsAny(
                query,
                "sistema ups",
                "respaldo electrico",
                "respaldo eléctrico",
                "ups")) {

            return "UPS";
        }

        if (containsAny(
                query,
                "raton",
                "ratón",
                "ratones",
                "mouse")) {

            return "MOUSE";
        }

        return null;
    }

    // =========================================================
    // ELIMINAR CATEGORÍA DE LA CONSULTA
    // =========================================================

    private static String removeCategory(
            String query,
            String category) {

        if (category == null) {
            return query;
        }

        String result = query;

        switch (category) {

            case "REFRIGERACION CPU":

                result = removeTerms(
                        result,
                        "refrigeracion cpu",
                        "refrigeración cpu",
                        "refrigeracion",
                        "refrigeración",
                        "cooler",
                        "coolers",
                        "disipador",
                        "disipadores",
                        "enfriamiento",
                        "cpu");

                break;

            case "MOTHERBOARD":

                result = removeTerms(
                        result,
                        "motherboard",
                        "motherboards",
                        "placa madre",
                        "placas madre",
                        "placa base");

                break;

            case "CPU":

                result = removeTerms(
                        result,
                        "procesador",
                        "procesadores",
                        "microprocesador",
                        "microprocesadores",
                        "cpu");

                break;

            case "GPU":

                result = removeTerms(
                        result,
                        "tarjeta grafica",
                        "tarjetas graficas",
                        "tarjeta gráfica",
                        "tarjetas gráficas",
                        "grafica",
                        "gráfica",
                        "graficas",
                        "gráficas",
                        "gpu");

                break;

            case "RAM":

                result = removeTerms(
                        result,
                        "memoria ram",
                        "memorias ram",
                        "memoria",
                        "memorias",
                        "ram");

                break;

            case "ALMACENAMIENTO":

                result = removeTerms(
                        result,
                        "unidad de almacenamiento",
                        "unidades de almacenamiento",
                        "almacenamiento",
                        "almacenamientos",
                        "ssd",
                        "ssds",
                        "hdd",
                        "hdds",
                        "disco",
                        "discos");

                break;

            case "PSU":

                result = removeTerms(
                        result,
                        "fuente de poder",
                        "fuente de alimentación",
                        "fuente de alimentacion",
                        "fuente",
                        "fuentes",
                        "psu");

                break;

            case "CASE":

                result = removeTerms(
                        result,
                        "gabinete",
                        "gabinetes",
                        "torre",
                        "chasis",
                        "case",
                        "cases");

                break;

            case "MONITOR":

                result = removeTerms(
                        result,
                        "monitor",
                        "monitores",
                        "pantalla",
                        "pantallas");

                break;

            case "UPS":

                result = removeTerms(
                        result,
                        "sistema ups",
                        "respaldo electrico",
                        "respaldo eléctrico",
                        "ups");

                break;

            case "MOUSE":

                result = removeTerms(
                        result,
                        "raton",
                        "ratón",
                        "ratones",
                        "mouse");

                break;

            default:
                break;
        }

        return result
                .replaceAll("\\s+", " ")
                .trim();
    }

    // =========================================================
    // NOMBRE
    // =========================================================

    public static Specification<Product> hasName(String query) {

        return (root, queryBuilder, cb) ->

        query == null || query.isBlank()
                ? null
                : cb.like(
                        cb.lower(root.get("name")),
                        "%" + query.toLowerCase(Locale.ROOT) + "%");
    }

    // =========================================================
    // MARCA
    // =========================================================

    public static Specification<Product> hasBrand(Long brandId) {

        return (root, queryBuilder, cb) ->

        brandId == null
                ? null
                : cb.equal(
                        root.get("brand").get("id"),
                        brandId);
    }

    // =========================================================
    // CATEGORÍA
    // =========================================================

    public static Specification<Product> hasCategory(Long categoryId) {

        return (root, queryBuilder, cb) ->

        categoryId == null
                ? null
                : cb.equal(
                        root.get("category").get("id"),
                        categoryId);
    }

    // =========================================================
    // PRECIO MÍNIMO
    // =========================================================

    public static Specification<Product> hasMinPrice(
            Double minPrice) {

        return (root, queryBuilder, cb) -> {

            if (minPrice == null) {
                return null;
            }

            Subquery<Long> subquery = queryBuilder.subquery(Long.class);

            var listing = subquery.from(Listing.class);

            subquery.select(
                    cb.literal(1L));

            subquery.where(

                    cb.equal(
                            listing.get("product").get("id"),
                            root.get("id")),

                    cb.greaterThanOrEqualTo(
                            listing.get("price"),
                            minPrice),

                    cb.isTrue(
                            listing.get("active")));

            return cb.exists(subquery);
        };
    }

    // =========================================================
    // PRECIO MÁXIMO
    // =========================================================

    public static Specification<Product> hasMaxPrice(
            Double maxPrice) {

        return (root, queryBuilder, cb) -> {

            if (maxPrice == null) {
                return null;
            }

            Subquery<Long> subquery = queryBuilder.subquery(Long.class);

            var listing = subquery.from(Listing.class);

            subquery.select(
                    cb.literal(1L));

            subquery.where(

                    cb.equal(
                            listing.get("product").get("id"),
                            root.get("id")),

                    cb.lessThanOrEqualTo(
                            listing.get("price"),
                            maxPrice),

                    cb.isTrue(
                            listing.get("active")));

            return cb.exists(subquery);
        };
    }

    // =========================================================
    // DISPONIBILIDAD
    // =========================================================

    public static Specification<Product> hasAvailableListing(
            Boolean available) {

        return (root, queryBuilder, cb) -> {

            if (!Boolean.TRUE.equals(available)) {
                return null;
            }

            Subquery<Long> subquery = queryBuilder.subquery(Long.class);

            var listing = subquery.from(Listing.class);

            subquery.select(
                    cb.literal(1L));

            subquery.where(

                    cb.equal(
                            listing.get("product").get("id"),
                            root.get("id")),

                    cb.isTrue(
                            listing.get("active")),

                    cb.isTrue(
                            listing.get("available")));

            return cb.exists(subquery);
        };
    }

    // =========================================================
    // PRODUCTO ACTIVO
    // =========================================================

    public static Specification<Product> isActive() {

        return (root, queryBuilder, cb) -> {

            /*
             * Fetch JOIN solamente para la consulta de datos.
             *
             * La consulta COUNT de la paginación no debe llevar FETCH.
             */
            if (queryBuilder.getResultType() != Long.class
                    && queryBuilder.getResultType() != long.class) {

                root.fetch(
                        "brand",
                        JoinType.INNER);

                root.fetch(
                        "category",
                        JoinType.INNER);
            }

            return cb.isTrue(
                    root.get("active"));
        };
    }

    // =========================================================
    // ELIMINAR TÉRMINOS
    // =========================================================

    private static String removeTerms(
            String value,
            String... terms) {

        String result = value;

        for (String term : terms) {

            result = result.replace(
                    term,
                    " ");
        }

        return result
                .replaceAll("\\s+", " ")
                .trim();
    }

    // =========================================================
    // CONTIENE ALGÚN TÉRMINO
    // =========================================================

    private static boolean containsAny(
            String value,
            String... terms) {

        for (String term : terms) {

            if (value.contains(term)) {
                return true;
            }
        }

        return false;
    }
}