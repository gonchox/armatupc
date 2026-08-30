package pe.armatupc.backend.catalog.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Product search filters.")
public class ProductFilterRequest {

    @Schema(description = "Search text", example = "7800")
    private String query;

    @Schema(description = "Brand identifier", example = "1")
    private Long brand;

    @Schema(description = "Category identifier", example = "2")
    private Long category;

    @Min(0)
    @Schema(description = "Minimum price", example = "100")
    private Double minPrice;

    @Min(0)
    @Schema(description = "Maximum price", example = "2000")
    private Double maxPrice;

    @Builder.Default
    @Schema(description = "Only products with an available active listing", example = "true")
    private Boolean available = false;

    @Builder.Default
    @Min(0)
    @Schema(description = "Page number", example = "0")
    private Integer page = 0;

    @Builder.Default
    @Min(1)
    @Max(100)
    @Schema(description = "Page size", example = "20")
    private Integer size = 20;

    @Builder.Default
    @Schema(description = "Sort field", example = "name")
    private String sort = "name";

    @Builder.Default
    @Schema(description = "Sort direction", example = "asc")
    private String direction = "asc";
}