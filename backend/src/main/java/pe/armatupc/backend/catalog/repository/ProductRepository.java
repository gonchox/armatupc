package pe.armatupc.backend.catalog.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import pe.armatupc.backend.catalog.entity.Product;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

import java.util.List;

import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ProductRepository
        extends JpaRepository<Product, Long>,
        JpaSpecificationExecutor<Product>,
        ProductRepositoryCustom {

    Optional<Product> findBySlug(String slug);

    Optional<Product> findBySku(String sku);

    boolean existsBySlug(String slug);

    boolean existsBySku(String sku);

    boolean existsBySlugAndIdNot(String slug, Long id);

    boolean existsBySkuAndIdNot(String sku, Long id);

    @Query("""
                SELECT p
                FROM Product p
                JOIN p.brand b
                JOIN p.category c
                WHERE p.active = true
                AND (
                    LOWER(p.name) LIKE LOWER(CONCAT('%', :query, '%'))
                    OR LOWER(p.sku) LIKE LOWER(CONCAT('%', :query, '%'))
                    OR LOWER(b.name) LIKE LOWER(CONCAT('%', :query, '%'))
                    OR LOWER(c.name) LIKE LOWER(CONCAT('%', :query, '%'))
                )
                ORDER BY p.name ASC
            """)
    List<Product> search(@Param("query") String query);

    List<Product> findTop10ByActiveTrueOrderByCreatedAtDesc();

    @Query("""
            SELECT p
            FROM Product p
            JOIN FETCH p.brand
            WHERE p.slug = :slug
            """)
    Optional<Product> findBySlugWithBrand(
            @Param("slug") String slug);

}