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
@Schema(description = "Best deal information.")
public class BestDealResponse {

    @Schema(example = "1")
    private Long productId;

    @Schema(example = "Ryzen 7 7800X3D")
    private String productName;

    @Schema(example = "https://...")
    private String imageUrl;

    @Schema(example = "2")
    private Long storeId;

    @Schema(example = "Impacto")
    private String storeName;

    @Schema(example = "1699.90")
    private BigDecimal price;

    @Schema(example = "PEN")
    private Currency currency;

    @Schema(example = "2026-08-06T15:30:00")
    private LocalDateTime lastUpdated;

    @Schema(example = "https://www.impacto.com.pe/producto/ryzen-7-7800x3d")
    private String productUrl;

}