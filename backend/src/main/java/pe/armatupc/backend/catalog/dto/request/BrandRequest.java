package pe.armatupc.backend.catalog.dto.request;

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
@Schema(description = "Request used to create or update a brand.")
public class BrandRequest {

    @Schema(description = "Brand name", example = "ASUS")
    @NotBlank(message = ValidationMessages.REQUIRED_NAME)
    @Size(max = DatabaseConstants.NAME_LENGTH)
    private String name;

    @Schema(description = "Unique slug", example = "asus")
    @NotBlank(message = ValidationMessages.REQUIRED_SLUG)
    @Size(max = DatabaseConstants.SLUG_LENGTH)
    private String slug;

    @Schema(description = "Brand logo URL", example = "https://logo.clearbit.com/asus.com")
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String logoUrl;

    @Schema(description = "Official website", example = "https://www.asus.com")
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String website;

}