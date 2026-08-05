package pe.armatupc.backend.catalog.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Brand information.")
public class BrandResponse {

    @Schema(example = "1")
    private Long id;

    @Schema(example = "ASUS")
    private String name;

    @Schema(example = "asus")
    private String slug;

    @Schema(example = "https://logo.clearbit.com/asus.com")
    private String logoUrl;

    @Schema(example = "https://www.asus.com")
    private String website;

    @Schema(example = "true")
    private Boolean active;

}