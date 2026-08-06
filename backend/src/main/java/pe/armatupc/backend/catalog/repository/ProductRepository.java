package pe.armatupc.backend.catalog.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import pe.armatupc.backend.catalog.entity.Product;

import java.util.Optional;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    Optional<Product> findBySlug(String slug);

    Optional<Product> findBySku(String sku);

    boolean existsBySlug(String slug);

    boolean existsBySku(String sku);

    boolean existsBySlugAndIdNot(String slug, Long id);

    boolean existsBySkuAndIdNot(String sku, Long id);

    List<Product> findByNameContainingIgnoreCaseOrderByNameAsc(String name);

}