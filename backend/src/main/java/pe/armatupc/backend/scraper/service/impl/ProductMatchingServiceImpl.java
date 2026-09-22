package pe.armatupc.backend.scraper.service.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.catalog.repository.ProductRepository;
import pe.armatupc.backend.scraper.dto.ScrapedProductData;
import pe.armatupc.backend.scraper.service.ProductMatchingService;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductMatchingServiceImpl
        implements ProductMatchingService {

    private final ProductRepository productRepository;

    @Override
    public Optional<Product> findExistingProduct(
            ScrapedProductData data) {

        // =========================================================
        // 1. MATCH POR SKU
        // =========================================================

        if (data.sku() != null && !data.sku().isBlank()) {

            String sku = normalize(data.sku());

            Optional<Product> product = productRepository.findBySku(sku);

            if (product.isPresent()) {
                return product;
            }
        }

        // =========================================================
        // 2. POR AHORA NO HACEMOS MATCHING POR NOMBRE
        // =========================================================

        return Optional.empty();
    }

    // =========================================================
    // PRIVATE METHODS
    // =========================================================

    private String normalize(String value) {

        if (value == null) {
            return null;
        }

        return value
                .trim()
                .toUpperCase();
    }
}