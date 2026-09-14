package pe.armatupc.backend.compatibility.rules;

import pe.armatupc.backend.catalog.dto.response.ProductResponse;

import java.util.List;
import java.util.Map;

import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getNumber;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getSpecs;

public final class PowerConsumptionRules {

    private PowerConsumptionRules() {
    }

    // =========================================================
    // CONSUMO CPU
    // =========================================================

    public static double getCpuConsumption(
            ProductResponse cpu) {

        if (cpu == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(cpu);

        return getNumber(
                specs.get("tdp"));
    }

    // =========================================================
    // CONSUMO GPU
    // =========================================================

    public static double getSingleGpuConsumption(
            ProductResponse gpu) {

        if (gpu == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(gpu);

        return getNumber(
                specs.get("powerConsumption"));
    }

    public static double getGpuConsumption(
            List<ProductResponse> gpus) {

        if (gpus == null || gpus.isEmpty()) {
            return 0;
        }

        double total = 0;

        for (ProductResponse gpu : gpus) {

            total += getSingleGpuConsumption(gpu);
        }

        return total;
    }

    // =========================================================
    // CONSUMO MOTHERBOARD
    // =========================================================

    public static double getMotherboardConsumption(
            ProductResponse motherboard) {

        if (motherboard == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(motherboard);

        if (specs.containsKey("powerConsumption")) {

            return getNumber(
                    specs.get("powerConsumption"));
        }

        return 50;
    }

    // =========================================================
    // CONSUMO RAM
    // =========================================================

    public static double getSingleRamConsumption(
            ProductResponse memory) {

        if (memory == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(memory);

        // =====================================================
        // CONSUMO ESPECÍFICO
        // =====================================================

        if (specs.containsKey("powerConsumption")) {

            return getNumber(
                    specs.get("powerConsumption"));
        }

        // =====================================================
        // DETECTAR KIT
        // =====================================================

        Object kit = specs.get("kit");

        if (kit != null && !kit.toString().isBlank()) {

            java.util.regex.Matcher match = java.util.regex.Pattern
                    .compile("^(\\d+)\\s*x", java.util.regex.Pattern.CASE_INSENSITIVE)
                    .matcher(kit.toString());

            if (match.find()) {

                int modules = Integer.parseInt(
                        match.group(1));

                return modules * 5;
            }
        }

        // =====================================================
        // MÓDULO INDIVIDUAL
        // =====================================================

        return 5;
    }

    public static double getRamConsumption(
            List<ProductResponse> memory) {

        if (memory == null || memory.isEmpty()) {
            return 0;
        }

        double total = 0;

        for (ProductResponse product : memory) {

            total += getSingleRamConsumption(product);
        }

        return total;
    }

    // =========================================================
    // CONSUMO STORAGE
    // =========================================================

    public static double getSingleStorageConsumption(
            ProductResponse storage) {

        if (storage == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(storage);

        if (specs.containsKey("powerConsumption")) {

            return getNumber(
                    specs.get("powerConsumption"));
        }

        return 5;
    }

    public static double getStorageConsumption(
            List<ProductResponse> storage) {

        if (storage == null || storage.isEmpty()) {
            return 0;
        }

        double total = 0;

        for (ProductResponse product : storage) {

            total += getSingleStorageConsumption(product);
        }

        return total;
    }

    // =========================================================
    // CONSUMO CPU COOLER
    // =========================================================

    public static double getCoolerConsumption(
            ProductResponse cooler) {

        if (cooler == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(cooler);

        if (specs.containsKey("powerConsumption")) {

            return getNumber(
                    specs.get("powerConsumption"));
        }

        Object type = specs.get("type");

        if (type != null
                && type.toString()
                        .toLowerCase()
                        .equals("aio")) {
            return 8;
        }

        return 5;
    }

    // =========================================================
    // CONSUMO CASE
    // =========================================================

    public static double getCaseConsumption(
            ProductResponse pcCase) {

        if (pcCase == null) {
            return 0;
        }

        Map<String, Object> specs = getSpecs(pcCase);

        if (specs.containsKey("powerConsumption")) {

            return getNumber(
                    specs.get("powerConsumption"));
        }

        double fans = getNumber(
                specs.get("includedFans"));

        return fans * 2;
    }

    // =========================================================
    // CONSUMO TOTAL
    // =========================================================

    public static int calculatePowerConsumption(
            ProductResponse cpu,
            List<ProductResponse> gpus,
            ProductResponse motherboard,
            List<ProductResponse> memory,
            List<ProductResponse> storage,
            ProductResponse cooler,
            ProductResponse pcCase) {

        double cpuConsumption = getCpuConsumption(cpu);

        double gpuConsumption = getGpuConsumption(gpus);

        double motherboardConsumption = getMotherboardConsumption(motherboard);

        double memoryConsumption = getRamConsumption(memory);

        double storageConsumption = getStorageConsumption(storage);

        double coolerConsumption = getCoolerConsumption(cooler);

        double caseConsumption = getCaseConsumption(pcCase);

        double total = cpuConsumption
                + gpuConsumption
                + motherboardConsumption
                + memoryConsumption
                + storageConsumption
                + coolerConsumption
                + caseConsumption;

        return (int) Math.round(total);
    }

    // =========================================================
    // PSU WATTAGE
    // =========================================================

    public static Double getPsuWattage(
            ProductResponse psu) {

        if (psu == null) {
            return 0.0;
        }

        Map<String, Object> specs = getSpecs(psu);

        return getNumber(
                specs.get("wattage"));
    }

    // =========================================================
    // PSU MARGIN
    // =========================================================

    public static Double getPsuMargin(
            ProductResponse cpu,
            List<ProductResponse> gpus,
            ProductResponse motherboard,
            List<ProductResponse> memory,
            List<ProductResponse> storage,
            ProductResponse cooler,
            ProductResponse pcCase,
            ProductResponse psu) {

        if (psu == null) {
            return null;
        }

        int consumption = calculatePowerConsumption(
                cpu,
                gpus,
                motherboard,
                memory,
                storage,
                cooler,
                pcCase);

        Double psuWattage = getPsuWattage(psu);

        if (psuWattage == null || psuWattage <= 0) {
            return null;
        }

        return psuWattage - consumption;
    }

    // =========================================================
    // VALIDAR PSU
    // =========================================================

    public static Boolean hasEnoughPsuPower(
            ProductResponse cpu,
            List<ProductResponse> gpus,
            ProductResponse motherboard,
            List<ProductResponse> memory,
            List<ProductResponse> storage,
            ProductResponse cooler,
            ProductResponse pcCase,
            ProductResponse psu) {

        if (psu == null) {
            return null;
        }

        int consumption = calculatePowerConsumption(
                cpu,
                gpus,
                motherboard,
                memory,
                storage,
                cooler,
                pcCase);

        Double psuWattage = getPsuWattage(psu);

        if (psuWattage == null || psuWattage <= 0) {
            return null;
        }

        return psuWattage >= consumption;
    }
}