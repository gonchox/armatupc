package pe.armatupc.backend.compatibility.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Compatibility issue detected between one or more PC components.")
public class CompatibilityIssue {

    @Schema(description = "Components involved in the compatibility issue.", example = "[\"cpu\", \"motherboard\"]")
    private List<String> components;

    @Schema(description = "Description of the compatibility issue.", example = "El CPU utiliza socket AM5, pero la placa madre utiliza socket LGA1700.")
    private String message;

    @Schema(description = "Issue severity.", example = "error", allowableValues = { "error", "warning" })
    private String severity;
}