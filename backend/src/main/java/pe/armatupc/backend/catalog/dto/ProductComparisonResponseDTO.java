package pe.armatupc.backend.catalog.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Builder
public class ProductComparisonResponseDTO {

    private Long productId;

    private String name;

    private String slug;

    private String imageUrl;

    private BigDecimal bestPrice;

    private String currency;

    private List<ProductPriceComparisonDTO> listings;

    private Long brandId;

    private String brandName;

    private Long categoryId;

    private String categoryName;

    private String categorySlug;

    private Object specifications;
}