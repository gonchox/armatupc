package pe.armatupc.backend.store.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class PriceHistoryStatsDTO {

    private BigDecimal currentPrice;

    private BigDecimal minimumPrice;

    private BigDecimal maximumPrice;

    private BigDecimal averagePrice;

    private BigDecimal variationPercent;

    private String currency;
}