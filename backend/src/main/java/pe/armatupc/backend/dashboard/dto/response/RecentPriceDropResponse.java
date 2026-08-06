package pe.armatupc.backend.dashboard.dto.response;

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
@Schema(description = "Recent price drop information.")
public class RecentPriceDropResponse {

    @Schema(example = "1")
    private Long productId;

    @Schema(example = "Ryzen 7 7800X3D")
    private String productName;

    @Schema(example = "https://image.url/product.jpg")
    private String imageUrl;

    @Schema(example = "2")
    private Long storeId;

    @Schema(example = "Impacto")
    private String storeName;

    @Schema(example = "1799.90")
    private BigDecimal previousPrice;

    @Schema(example = "1699.90")
    private BigDecimal currentPrice;

    @Schema(example = "100.00")
    private BigDecimal difference;

    @Schema(example = "5.56")
    private Double dropPercentage;

    @Schema(example = "PEN")
    private Currency currency;

    @Schema(example = "2026-08-06T15:30:00")
    private LocalDateTime scrapedAt;

    @Schema(example = "https://impacto.com.pe/producto/ryzen-7-7800x3d")
    private String productUrl;

}