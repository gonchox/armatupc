package pe.armatupc.backend.store.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Store information.")
public class StoreResponse {

    @Schema(example = "1")
    private Long id;

    @Schema(example = "CompuVision")
    private String name;

    @Schema(example = "compuvision")
    private String slug;

    @Schema(example = "https://logo.clearbit.com/compuvision.com")
    private String logoUrl;

    @Schema(example = "https://www.compuvision.com")
    private String website;

    @Schema(example = "true")
    private Boolean active;

}