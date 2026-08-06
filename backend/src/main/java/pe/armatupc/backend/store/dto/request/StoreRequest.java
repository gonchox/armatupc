package pe.armatupc.backend.store.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.common.constants.DatabaseConstants;
import pe.armatupc.backend.common.constants.ValidationMessages;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Request used to create or update a store.")
public class StoreRequest {

    @Schema(description = "Store name", example = "CompuVision")
    @NotBlank(message = ValidationMessages.REQUIRED_NAME)
    @Size(max = DatabaseConstants.NAME_LENGTH)
    private String name;

    @Schema(description = "Unique slug", example = "compuvision")
    @NotBlank(message = ValidationMessages.REQUIRED_SLUG)
    @Size(max = DatabaseConstants.SLUG_LENGTH)
    private String slug;

    @Schema(description = "Store logo URL", example = "https://logo.clearbit.com/compuvision.com")
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String logoUrl;

    @Schema(description = "Official website", example = "https://www.compuvision.com")
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String website;

}