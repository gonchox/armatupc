package pe.armatupc.backend.catalog.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.common.constants.DatabaseConstants;
import pe.armatupc.backend.common.constants.ValidationMessages;

import jakarta.validation.constraints.NotNull;

import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Request used to create or update a product.")
public class ProductRequest {

    @Schema(description = "Brand identifier", example = "1")
    @NotNull(message = ValidationMessages.REQUIRED_BRAND)
    private Long brandId;

    @Schema(description = "Category identifier", example = "2")
    @NotNull(message = ValidationMessages.REQUIRED_CATEGORY)
    private Long categoryId;

    @Schema(description = "Product name", example = "Ryzen 7 7800X3D")
    @NotBlank(message = ValidationMessages.REQUIRED_NAME)
    @Size(max = DatabaseConstants.NAME_LENGTH)
    private String name;

    @Schema(description = "Unique product slug", example = "ryzen-7-7800x3d")
    @NotBlank(message = ValidationMessages.REQUIRED_SLUG)
    @Size(max = DatabaseConstants.SLUG_LENGTH)
    private String slug;

    @Schema(description = "Internal product SKU", example = "AMD-R7-7800X3D")
    @Size(max = DatabaseConstants.SKU_LENGTH)
    private String sku;

    @Schema(description = "Main product image URL")
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String imageUrl;

    @Schema(description = "Thumbnail image URL")
    @Size(max = DatabaseConstants.URL_LENGTH)
    private String thumbnailUrl;

    @Schema(description = "Detailed product description")
    @Size(max = DatabaseConstants.DESCRIPTION_LENGTH)
    private String description;

    @Schema(description = "Dynamic product specifications", example = """
            {
              "socket":"AM5",
              "cores":8,
              "threads":16
            }
            """)
    private Map<String, Object> specifications;

}