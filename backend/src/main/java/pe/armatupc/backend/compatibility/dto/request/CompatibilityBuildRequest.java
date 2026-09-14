package pe.armatupc.backend.compatibility.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "PC build used to validate component compatibility.")
public class CompatibilityBuildRequest {

    @Schema(description = "CPU product ID.", example = "1")
    private Long cpuProductId;

    @Schema(description = "Motherboard product ID.", example = "10")
    private Long motherboardProductId;

    @Schema(description = "CPU cooler product ID.", example = "20")
    private Long coolerProductId;

    @Schema(description = "RAM product IDs. Multiple memory modules can be included.", example = "[30, 31]")
    private List<Long> memoryProductIds;

    @Schema(description = "Storage product IDs. Multiple storage devices can be included.", example = "[40]")
    private List<Long> storageProductIds;

    @Schema(description = "GPU product IDs.", example = "[50]")
    private List<Long> gpuProductIds;

    @Schema(description = "PC case product ID.", example = "60")
    private Long caseProductId;

    @Schema(description = "Power supply product ID.", example = "70")
    private Long psuProductId;
}