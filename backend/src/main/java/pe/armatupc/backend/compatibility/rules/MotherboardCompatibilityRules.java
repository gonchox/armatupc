package pe.armatupc.backend.compatibility.rules;

import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityIssue;

import java.util.List;
import java.util.Map;

import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.arrayIncludesNormalized;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.createIssue;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getSpecs;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.normalize;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.toArray;

public final class MotherboardCompatibilityRules {

    private MotherboardCompatibilityRules() {
    }

    // =========================================================
    // MOTHERBOARD ↔ RAM
    // =========================================================

    public static CompatibilityIssue checkMotherboardRam(
            ProductResponse motherboard,
            List<ProductResponse> memory) {

        if (motherboard == null
                || memory == null
                || memory.isEmpty()) {
            return null;
        }

        Map<String, Object> motherboardSpecs = getSpecs(motherboard);

        String motherboardMemoryType = normalize(motherboardSpecs.get("memoryType"));

        // =====================================================
        // TIPO DE MEMORIA
        // =====================================================

        for (ProductResponse ram : memory) {

            if (ram == null) {
                continue;
            }

            Map<String, Object> ramSpecs = getSpecs(ram);

            String ramType = normalize(ramSpecs.get("type"));

            if (!motherboardMemoryType.isEmpty()
                    && !ramType.isEmpty()
                    && !motherboardMemoryType.equals(ramType)) {

                return createIssue(
                        List.of("motherboard", "memory"),

                        "La motherboard utiliza "
                                + motherboardSpecs.get("memoryType")
                                + ", pero la memoria seleccionada es "
                                + ramSpecs.get("type")
                                + ".");
            }
        }

        // =====================================================
        // CANTIDAD DE MÓDULOS
        // =====================================================

        int totalModules = 0;

        for (ProductResponse ram : memory) {

            if (ram == null) {
                continue;
            }

            totalModules += getKitModules(ram);
        }

        Double memorySlots = CompatibilityHelpers.getNumber(
                motherboardSpecs.get("memorySlots"));

        if (memorySlots != null
                && memorySlots > 0
                && totalModules > memorySlots) {

            return createIssue(
                    List.of("motherboard", "memory"),

                    "La configuración de memoria requiere "
                            + totalModules
                            + " módulos, pero la motherboard solo dispone de "
                            + formatNumber(memorySlots)
                            + " slots de memoria.");
        }

        // =====================================================
        // CAPACIDAD TOTAL
        // =====================================================

        double totalMemory = 0;

        for (ProductResponse ram : memory) {

            if (ram == null) {
                continue;
            }

            totalMemory += getKitCapacity(ram);
        }

        Double maxMemory = CompatibilityHelpers.getGB(
                motherboardSpecs.get("maxMemory"));

        if (maxMemory != null
                && maxMemory > 0
                && totalMemory > maxMemory) {

            return createIssue(
                    List.of("motherboard", "memory"),

                    "La configuración de memoria tiene una capacidad total de "
                            + formatNumber(totalMemory)
                            + "GB, pero la motherboard soporta como máximo "
                            + motherboardSpecs.get("maxMemory")
                            + ".");
        }

        return null;
    }

    // =========================================================
    // OBTENER CANTIDAD DE MÓDULOS DEL KIT
    // =========================================================

    private static int getKitModules(
            ProductResponse memory) {

        if (memory == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(memory);

        Object kit = specs.get("kit");

        if (kit == null
                || kit.toString().isBlank()) {
            return 1;
        }

        java.util.regex.Matcher matcher = java.util.regex.Pattern
                .compile(
                        "^(\\d+)\\s*x",
                        java.util.regex.Pattern.CASE_INSENSITIVE)
                .matcher(kit.toString());

        if (matcher.find()) {

            return Math.max(
                    1,
                    Integer.parseInt(matcher.group(1)));
        }

        return 1;
    }

    // =========================================================
    // OBTENER CAPACIDAD TOTAL DEL KIT
    // =========================================================

    private static double getKitCapacity(
            ProductResponse memory) {

        if (memory == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(memory);

        Double capacity = CompatibilityHelpers.getGB(
                specs.get("capacity"));

        if (capacity == null) {
            return 0;
        }

        return capacity * getKitModules(memory);
    }

    // =========================================================
    // FORMATEAR NÚMEROS
    // =========================================================

    private static String formatNumber(
            double value) {

        if (value == Math.rint(value)) {
            return String.valueOf((long) value);
        }

        return String.valueOf(value);
    }

    // =========================================================
    // MOTHERBOARD ↔ CASE
    // =========================================================

    public static CompatibilityIssue checkMotherboardCase(
            ProductResponse motherboard,
            ProductResponse pcCase) {

        if (motherboard == null || pcCase == null) {
            return null;
        }

        Map<String, Object> motherboardSpecs = getSpecs(motherboard);

        Map<String, Object> caseSpecs = getSpecs(pcCase);

        Object motherboardFormFactor = motherboardSpecs.get("formFactor");

        Object caseFormFactor = caseSpecs.get("formFactor");

        if (motherboardFormFactor == null
                || caseFormFactor == null) {
            return null;
        }

        String normalizedMotherboardFormFactor = normalize(motherboardFormFactor);

        List<Object> supportedFormFactors = toArray(caseFormFactor);

        boolean compatible = supportedFormFactors.stream()
                .map(CompatibilityHelpers::normalize)
                .anyMatch(
                        normalizedMotherboardFormFactor::equals);

        if (!compatible) {

            return createIssue(
                    List.of("motherboard", "case"),

                    "La motherboard utiliza formato "
                            + motherboardSpecs.get("formFactor")
                            + ", pero el case no soporta ese formato.");
        }

        return null;
    }

    // =========================================================
    // MOTHERBOARD ↔ STORAGE
    // =========================================================

    public static CompatibilityIssue checkMotherboardStorage(
            ProductResponse motherboard,
            List<ProductResponse> storage) {

        if (motherboard == null
                || storage == null
                || storage.isEmpty()) {
            return null;
        }

        Map<String, Object> motherboardSpecs = getSpecs(motherboard);

        Double m2Slots = CompatibilityHelpers.getNumber(
                motherboardSpecs.get("m2Slots"));

        if (m2Slots == null || m2Slots <= 0) {
            return null;
        }

        int m2Count = 0;

        for (ProductResponse storageProduct : storage) {

            if (storageProduct == null) {
                continue;
            }

            Map<String, Object> storageSpecs = getSpecs(storageProduct);

            String formFactor = normalize(storageSpecs.get("formFactor"));

            if (formFactor.contains("m.2")) {
                m2Count++;
            }
        }

        if (m2Count > m2Slots) {

            return createIssue(
                    List.of("motherboard", "storage"),

                    "La configuración requiere "
                            + m2Count
                            + " slots M.2, pero la motherboard solo dispone de "
                            + formatNumber(m2Slots)
                            + ".");
        }

        return null;
    }
}