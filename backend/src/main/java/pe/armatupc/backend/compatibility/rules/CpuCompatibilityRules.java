package pe.armatupc.backend.compatibility.rules;

import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityIssue;

import java.util.List;
import java.util.Map;

import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.createIssue;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getSpecs;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.normalize;

public final class CpuCompatibilityRules {

    private CpuCompatibilityRules() {
    }

    // =========================================================
    // CPU ↔ MOTHERBOARD
    // =========================================================

    public static CompatibilityIssue checkCpuMotherboard(
            ProductResponse cpu,
            ProductResponse motherboard) {

        if (cpu == null || motherboard == null) {
            return null;
        }

        Map<String, Object> cpuSpecs = getSpecs(cpu);
        Map<String, Object> motherboardSpecs = getSpecs(motherboard);

        String cpuSocket = normalize(
                cpuSpecs.get("socket"));

        String motherboardSocket = normalize(
                motherboardSpecs.get("socket"));

        if (cpuSocket.isEmpty()
                || motherboardSocket.isEmpty()) {
            return null;
        }

        if (!cpuSocket.equals(motherboardSocket)) {

            return createIssue(
                    List.of("cpu", "motherboard"),

                    "El CPU utiliza socket "
                            + cpuSpecs.get("socket")
                            + ", pero la placa madre utiliza socket "
                            + motherboardSpecs.get("socket")
                            + ".");
        }

        return null;
    }
}