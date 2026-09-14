package pe.armatupc.backend.compatibility.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Result of a PC build compatibility validation.")
public class CompatibilityResult {

    @Schema(description = "Indicates whether the complete build is compatible.", example = "true")
    private Boolean compatible;

    @Schema(description = "All compatibility issues detected during validation.")
    private List<CompatibilityIssue> issues;

    @Schema(description = "Compatibility errors that make the build incompatible.")
    private List<CompatibilityIssue> errors;

    @Schema(description = "Compatibility warnings that do not make the build incompatible.")
    private List<CompatibilityIssue> warnings;
}