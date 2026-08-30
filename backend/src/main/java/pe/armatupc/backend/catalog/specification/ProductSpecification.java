package pe.armatupc.backend.catalog.specification;

import org.springframework.data.jpa.domain.Specification;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.store.entity.Listing;

import jakarta.persistence.criteria.JoinType;
import jakarta.persistence.criteria.Subquery;

public final class ProductSpecification {

    private ProductSpecification() {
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