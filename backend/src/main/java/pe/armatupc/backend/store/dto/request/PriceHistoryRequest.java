package pe.armatupc.backend.store.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

import jakarta.validation.constraints.NotNull;

import lombok.*;

import pe.armatupc.backend.common.constants.ValidationMessages;
import pe.armatupc.backend.common.enums.Currency;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Request used to create a price history entry.")
public class PriceHistoryRequest {

    @Schema(example = "1")
    @NotNull(message = ValidationMessages.REQUIRED_LISTING)
    private Long listingId;

    @Schema(example = "1899.90")
    @NotNull(message = ValidationMessages.REQUIRED_PRICE)
    private BigDecimal price;

    @Schema(example = "PEN")
    @NotNull(message = ValidationMessages.REQUIRED_CURRENCY)
    private Currency currency;

    @Schema(example = "10")
    private Integer stock;

    @Schema(example = "true")
    @NotNull(message = ValidationMessages.REQUIRED_AVAILABILITY)
    private Boolean available;

}