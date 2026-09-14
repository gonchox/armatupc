package pe.armatupc.backend.compatibility.rules;

import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityIssue;

import java.util.List;
import java.util.Map;

import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.createIssue;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getSpecs;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.normalize;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.toArray;

public final class CoolerCompatibilityRules {

    private CoolerCompatibilityRules() {
    }

    // =========================================================
    // CPU ↔ COOLER
    // =========================================================

    public static CompatibilityIssue checkCpuCooler(
            ProductResponse cpu,
            ProductResponse cooler) {

        if (cpu == null || cooler == null) {
            return null;
        }

        Map<String, Object> cpuSpecs = getSpecs(cpu);
        Map<String, Object> coolerSpecs = getSpecs(cooler);

        Object cpuSocket = cpuSpecs.get("socket");
        Object coolerSocketSupport = coolerSpecs.get("socketSupport");

        if (cpuSocket == null || coolerSocketSupport == null) {
            return null;
        }

        String normalizedCpuSocket = normalize(cpuSocket);

        List<Object> supportedSockets = toArray(coolerSocketSupport);

        boolean compatible = supportedSockets.stream()
                .map(CoolerCompatibilityRules::normalizeSocket)
                .anyMatch(normalizedCpuSocket::equals);

        if (!compatible) {

            return createIssue(
                    List.of("cpu", "cooler"),

                    "El CPU utiliza socket "
                            + cpuSpecs.get("socket")
                            + ", pero el cooler no soporta ese socket.");
        }

        return null;
    }

    // =========================================================
    // COOLER ↔ CASE
    // =========================================================

    public static CompatibilityIssue checkCoolerCase(
            ProductResponse cooler,
            ProductResponse pcCase) {

        if (cooler == null || pcCase == null) {
            return null;
        }

        Map<String, Object> coolerSpecs = getSpecs(cooler);
        Map<String, Object> caseSpecs = getSpecs(pcCase);

        String coolerType = normalize(coolerSpecs.get("type"));

        // =========================================================
        // AIO → RADIADOR
        // =========================================================

        if ("aio".equals(coolerType)) {

            String radiatorSize = normalize(
                    coolerSpecs.get("radiatorSize"));

            List<Object> supportedRadiators = toArray(caseSpecs.get("radiatorSupport"));

            if (!radiatorSize.isEmpty()
                    && !supportedRadiators.isEmpty()) {

                boolean compatible = supportedRadiators.stream()
                        .map(CompatibilityHelpers::normalize)
                        .anyMatch(radiatorSize::equals);

                if (!compatible) {

                    return createIssue(
                            List.of("cooler", "case"),

                            "El cooler utiliza un radiador de "
                                    + coolerSpecs.get("radiatorSize")
                                    + ", pero el case no soporta ese tamaño.");
                }
            }

            return null;
        }

        // =========================================================
        // AIR COOLER → ALTURA
        // =========================================================

        Double coolerHeight = CompatibilityHelpers.getNumber(
                coolerSpecs.get("height"));

        Double maxCoolerHeight = CompatibilityHelpers.getNumber(
                caseSpecs.get("maxCpuCoolerHeight"));

        if (coolerHeight == null
                || maxCoolerHeight == null) {

            return null;
        }

        if (coolerHeight > maxCoolerHeight) {

            return createIssue(
                    List.of("cooler", "case"),

                    "El cooler mide "
                            + coolerSpecs.get("height")
                            + ", pero el case admite coolers de hasta "
                            + caseSpecs.get("maxCpuCoolerHeight")
                            + ".");
        }

        return null;
    }

    private static String normalizeSocket(Object value) {
        return normalize(value);
    }
}