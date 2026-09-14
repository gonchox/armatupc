package pe.armatupc.backend.compatibility.rules;

import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityIssue;

import java.util.List;
import java.util.Map;

import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.createIssue;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getNumber;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getSpecs;

public final class GpuCompatibilityRules {

    private GpuCompatibilityRules() {
    }

    // =========================================================
    // GPU ↔ CASE
    // =========================================================

    public static CompatibilityIssue checkGpuCase(
            ProductResponse gpu,
            ProductResponse pcCase) {

        if (gpu == null || pcCase == null) {
            return null;
        }

        Map<String, Object> gpuSpecs = getSpecs(gpu);

        Map<String, Object> caseSpecs = getSpecs(pcCase);

        Double gpuLength = getNumber(gpuSpecs.get("length"));

        Double maxGpuLength = getNumber(caseSpecs.get("maxGpuLength"));

        if (gpuLength == null
                || maxGpuLength == null) {
            return null;
        }

        if (gpuLength > maxGpuLength) {

            return createIssue(
                    List.of("gpu", "case"),

                    "La GPU mide "
                            + gpuSpecs.get("length")
                            + ", pero el case admite GPUs de hasta "
                            + caseSpecs.get("maxGpuLength")
                            + ".");
        }

        return null;
    }
}