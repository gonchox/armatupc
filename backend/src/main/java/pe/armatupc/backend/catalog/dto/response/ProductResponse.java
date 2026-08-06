package pe.armatupc.backend.catalog.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.Map;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Product information.")
public class ProductResponse {

    @Schema(example = "15")
    private Long id;

    @Schema(example = "1")
    private Long brandId;

    @Schema(example = "AMD")
    private String brandName;

    @Schema(example = "2")
    private Long categoryId;

    @Schema(example = "CPU")
    private String categoryName;

    @Schema(example = "Ryzen 7 7800X3D")
    private String name;

    @Schema(example = "ryzen-7-7800x3d")
    private String slug;

    @Schema(example = "AMD-R7-7800X3D")
    private String sku;

    @Schema(example = "https://...")
    private String imageUrl;

    @Schema(example = "https://...")
    private String thumbnailUrl;

    private String description;

    @Schema(description = "Product specifications", example = """
            {
              "socket":"AM5",
              "cores":8,
              "threads":16,
              "cache":"96 MB"
            }
            """)
    private Map<String, Object> specifications;

    private Boolean active;

}