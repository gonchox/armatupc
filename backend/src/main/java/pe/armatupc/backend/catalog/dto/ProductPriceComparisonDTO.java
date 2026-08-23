package pe.armatupc.backend.catalog.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class ProductPriceComparisonDTO {

    private Long listingId;

    private String storeName;

    private String storeSlug;

    private String storeLogo;

    private String productUrl;

    private BigDecimal price;

    private String currency;

    private Integer stock;

    private Boolean available;

    private String scrapeResult;

    private Boolean active;

    private Boolean bestPrice;

}