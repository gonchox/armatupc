package pe.armatupc.backend.catalog.specification;

import org.springframework.data.jpa.domain.Specification;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.store.entity.Listing;

import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Subquery;

import org.hibernate.query.criteria.JpaExpression;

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

            String[] terms = query
                    .trim()
                    .toLowerCase()
                    .split("\\s+");

            var predicates = new java.util.ArrayList<jakarta.persistence.criteria.Predicate>();

            /*
             * Convertimos el JSONB a TEXT usando la API de Hibernate.
             *
             * Esto genera conceptualmente:
             *
             * CAST(p.specifications AS varchar)
             *
             * y permite hacer:
             *
             * LOWER(CAST(p.specifications AS varchar))
             *
             * sin intentar hacer LOWER directamente sobre JSONB.
             */

            @SuppressWarnings("unchecked")
            JpaExpression<String> specificationsText = ((JpaExpression<?>) root.get("specifications"))
                    .cast(String.class);

            var specificationsLower = cb.lower(specificationsText);

            for (String term : terms) {

                if (term.isBlank()) {
                    continue;
                }

                String search = "%" + term + "%";

                // =====================================================
                // CAMPOS GENERALES
                // =====================================================

                var generalSearch = cb.or(
                        cb.like(
                                cb.lower(root.get("name")),
                                search),

                        cb.like(
                                cb.lower(root.get("sku")),
                                search),

                        cb.like(
                                cb.lower(root.get("brand").get("name")),
                                search),

                        cb.like(
                                cb.lower(root.get("category").get("name")),
                                search));

                // =====================================================
                // ESPECIFICACIONES JSONB
                // =====================================================

                var specificationsSearch = cb.like(
                        specificationsLower,
                        search);

                // =====================================================
                // TÉRMINO ACTUAL
                // =====================================================

                predicates.add(
                        cb.or(
                                generalSearch,
                                specificationsSearch));
            }

            if (predicates.isEmpty()) {
                return null;
            }

            // =========================================================
            // TODOS LOS TÉRMINOS DEBEN CUMPLIRSE
            // =========================================================

            return cb.and(
                    predicates.toArray(
                            new jakarta.persistence.criteria.Predicate[0]));
        };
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
                        "%" + query.toLowerCase() + "%");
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

    public static Specification<Product> hasMinPrice(Double minPrice) {

        return (root, queryBuilder, cb) -> {

            if (minPrice == null) {
                return null;
            }

            Subquery<Long> subquery = queryBuilder.subquery(Long.class);

            var listing = subquery.from(Listing.class);

            subquery.select(cb.literal(1L));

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

    public static Specification<Product> hasMaxPrice(Double maxPrice) {

        return (root, queryBuilder, cb) -> {

            if (maxPrice == null) {
                return null;
            }

            Subquery<Long> subquery = queryBuilder.subquery(Long.class);

            var listing = subquery.from(Listing.class);

            subquery.select(cb.literal(1L));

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

            subquery.select(cb.literal(1L));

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

            // Fetch JOIN solamente para la consulta de datos.
            // La consulta COUNT de la paginación no debe llevar FETCH.
            if (queryBuilder.getResultType() != Long.class
                    && queryBuilder.getResultType() != long.class) {

                root.fetch("brand", JoinType.INNER);
                root.fetch("category", JoinType.INNER);
            }

            return cb.isTrue(
                    root.get("active"));
        };
    }
}