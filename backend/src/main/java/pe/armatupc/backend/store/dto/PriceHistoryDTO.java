package pe.armatupc.backend.store.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Builder
public class PriceHistoryDTO {

    private Long listingId;

    private String storeName;

    private BigDecimal price;

    private String currency;

    private Integer stock;

    private Boolean available;

    private LocalDateTime scrapedAt;
}