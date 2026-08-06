package pe.armatupc.backend.store.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Listing information.")
public class ListingResponse {

    @Schema(example = "1")
    private Long id;

    @Schema(example = "1")
    private Long productId;

    @Schema(example = "Ryzen 7 7800X3D")
    private String productName;

    @Schema(example = "2")
    private Long storeId;

    @Schema(example = "CompuVision")
    private String storeName;

    @Schema(example = "https://www.compuvision.pe/producto/ryzen-7-7800x3d")
    private String productUrl;

    @Schema(example = "https://afiliado.com/producto/123")
    private String affiliateUrl;

    @Schema(example = "CPU-AMD-7800X3D")
    private String storeSku;

    @Schema(example = "1899.90")
    private BigDecimal price;

    @Schema(example = "PEN")
    private Currency currency;

    @Schema(example = "10")
    private Integer stock;

    @Schema(example = "true")
    private Boolean available;

    @Schema(example = "2026-08-06T15:30:00")
    private LocalDateTime lastScrapedAt;

    @Schema(example = "SUCCESS")
    private ScrapeResult scrapeResult;

    @Schema(example = "true")
    private Boolean active;

}