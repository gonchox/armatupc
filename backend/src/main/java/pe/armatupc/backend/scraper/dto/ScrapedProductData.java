package pe.armatupc.backend.scraper.dto;

import lombok.Builder;

import pe.armatupc.backend.common.enums.Currency;

import java.math.BigDecimal;
import java.util.Map;

@Builder
public record ScrapedProductData(

        // ============================================
        // Product information
        // ============================================

        String name,

        String sku,

        String brand,

        String category,

        String imageUrl,

        String thumbnailUrl,

        String description,

        Map<String, Object> specifications,

        // ============================================
        // Store information
        // ============================================

        String productUrl,

        String storeSku,

        // ============================================
        // Listing information
        // ============================================

        BigDecimal price,

        Currency currency,

        Integer stock,

        Boolean available

) {
}