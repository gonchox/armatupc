package pe.armatupc.backend.store.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.common.constants.DatabaseConstants;
import pe.armatupc.backend.common.constants.ValidationMessages;
import pe.armatupc.backend.common.enums.Currency;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Request used to create or update a listing.")
public class ListingRequest {

    @Schema(description = "Product identifier", example = "1")
    @NotNull(message = ValidationMessages.REQUIRED_PRODUCT)
    private Long productId;

    @Schema(description = "Store identifier", example = "2")
    @NotNull(message = ValidationMessages.REQUIRED_STORE)
    private Long storeId;

    @Schema(description = "Product page URL", example = "https://www.memorykings.pe/producto/ryzen-7-7800x3d")
    @NotBlank(message = ValidationMessages.REQUIRED_URL)
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String productUrl;

    @Schema(description = "Affiliate URL", example = "https://afiliado.com/producto/123")
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String affiliateUrl;

    @Schema(description = "Store SKU", example = "CPU-AMD-7800X3D")
    @Size(max = DatabaseConstants.SKU_LENGTH)
    private String storeSku;

    @Schema(description = "Current product price", example = "1899.90")
    @NotNull(message = ValidationMessages.REQUIRED_PRICE)
    private BigDecimal price;

    @Schema(description = "Currency", example = "PEN")
    @NotNull(message = ValidationMessages.REQUIRED_CURRENCY)
    private Currency currency;

    @Schema(description = "Available stock", example = "10")
    private Integer stock;

    @Schema(description = "Availability", example = "true")
    @NotNull(message = ValidationMessages.REQUIRED_AVAILABILITY)
    private Boolean available;

}