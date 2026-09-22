package pe.armatupc.backend.scraper.service;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.scraper.dto.ScrapedProductData;

import java.util.Optional;

public interface ProductMatchingService {

    /**
     * Busca un producto existente que corresponda
     * al producto descubierto por el scraper.
     */
    Optional<Product> findExistingProduct(
            ScrapedProductData data);

}