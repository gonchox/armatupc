package pe.armatupc.backend.catalog.specification;

import org.springframework.data.jpa.domain.Specification;

import pe.armatupc.backend.catalog.entity.Product;

public final class ProductSpecification {

    private ProductSpecification() {
    }

    public static Specification<Product> hasName(String query) {

        return (root, queryBuilder, cb) ->

        query == null || query.isBlank()
                ? null
                : cb.like(
                        cb.lower(root.get("name")),
                        "%" + query.toLowerCase() + "%");

    }

    public static Specification<Product> hasBrand(Long brandId) {

        return (root, queryBuilder, cb) ->

        brandId == null
                ? null
                : cb.equal(root.get("brand").get("id"), brandId);

    }

    public static Specification<Product> hasCategory(Long categoryId) {

        return (root, queryBuilder, cb) ->

        categoryId == null
                ? null
                : cb.equal(root.get("category").get("id"), categoryId);

    }

    public static Specification<Product> isActive() {

        return (root, queryBuilder, cb) ->

        cb.isTrue(root.get("active"));

    }

}