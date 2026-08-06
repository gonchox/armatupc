package pe.armatupc.backend.catalog.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Category information.")
public class CategoryResponse {
    @Schema(example = "1")
    private Long id;

    @Schema(example = "CPU")
    private String name;

    @Schema(example = "cpu")
    private String slug;

    @Schema(example = "true")
    private Boolean active;
}
