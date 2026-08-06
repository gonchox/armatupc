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
@Schema(description = "Request used to create or update a category.")
public class CategoryRequest {

    @Schema(description = "Category name", example = "CPU")
    @NotBlank(message = ValidationMessages.REQUIRED_NAME)
    @Size(max = DatabaseConstants.NAME_LENGTH)
    private String name;

    @Schema(description = "Unique category slug", example = "cpu")
    @NotBlank(message = ValidationMessages.REQUIRED_SLUG)
    @Size(max = DatabaseConstants.SLUG_LENGTH)
    private String slug;

}
