package pe.armatupc.backend.catalog.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import pe.armatupc.backend.catalog.entity.Product;

public interface ProductRepositoryCustom {

    Page<Product> findAllWithDetails(
            Specification<Product> specification,
            Pageable pageable);
}
