package pe.armatupc.backend.store.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

import pe.armatupc.backend.common.enums.Currency;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Price history information.")
public class PriceHistoryResponse {

    @Schema(example = "1")
    private Long id;

    @Schema(example = "1")
    private Long listingId;

    @Schema(example = "1")
    private Long storeId;

    @Schema(example = "CompuVision")
    private String storeName;

    @Schema(example = "1")
    private Long productId;

    @Schema(example = "Ryzen 7 7800X3D")
    private String productName;

    @Schema(example = "1899.90")
    private BigDecimal price;

    @Schema(example = "PEN")
    private Currency currency;

    @Schema(example = "10")
    private Integer stock;

    @Schema(example = "true")
    private Boolean available;

    @Schema(example = "2026-08-06T09:30:00")
    private LocalDateTime scrapedAt;

}