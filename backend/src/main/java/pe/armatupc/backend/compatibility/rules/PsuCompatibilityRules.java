package pe.armatupc.backend.compatibility.rules;

import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityIssue;

import java.util.List;
import java.util.Map;

import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.createIssue;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getNumber;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.getSpecs;
import static pe.armatupc.backend.compatibility.rules.CompatibilityHelpers.normalize;
import static pe.armatupc.backend.compatibility.rules.PowerConsumptionRules.calculatePowerConsumption;

public final class PsuCompatibilityRules {

    private PsuCompatibilityRules() {
    }

    // =========================================================
    // GPU ↔ PSU — POTENCIA RECOMENDADA
    // =========================================================

    public static CompatibilityIssue checkGpuPsuPower(
            List<ProductResponse> gpus,
            ProductResponse psu) {

        if (gpus == null || psu == null) {
            return null;
        }

        if (gpus.isEmpty()) {
            return null;
        }

        Map<String, Object> psuSpecs = getSpecs(psu);

        Double psuWattage = getNumber(psuSpecs.get("wattage"));

        if (psuWattage == null) {
            return null;
        }

        // =====================================================
        // SUMAR POTENCIA RECOMENDADA
        // =====================================================

        double totalRecommendedPsu = 0;

        boolean gpuWithoutRecommendation = false;

        for (ProductResponse currentGpu : gpus) {

            if (currentGpu == null) {
                continue;
            }

            Map<String, Object> gpuSpecs = getSpecs(currentGpu);

            Double recommendedPsu = getNumber(
                    gpuSpecs.get("recommendedPSU"));

            if (recommendedPsu != null) {

                totalRecommendedPsu += recommendedPsu;

            } else {

                gpuWithoutRecommendation = true;
            }
        }

        /*
         * Si alguna GPU no tiene información
         * de recommendedPSU, no generamos una
         * incompatibilidad basándonos en datos
         * incompletos.
         */
        if (gpuWithoutRecommendation) {
            return null;
        }

        // =====================================================
        // VALIDAR
        // =====================================================

        if (psuWattage < totalRecommendedPsu) {

            String gpuText;

            if (gpus.size() == 1) {

                gpuText = "La GPU recomienda una fuente de al menos "
                        + formatNumber(totalRecommendedPsu)
                        + "W";

            } else {

                gpuText = "Las "
                        + gpus.size()
                        + " GPUs seleccionadas recomiendan en conjunto una fuente de al menos "
                        + formatNumber(totalRecommendedPsu)
                        + "W";
            }

            return createIssue(
                    List.of("gpu", "psu"),

                    gpuText
                            + ", pero la fuente seleccionada es de "
                            + psuSpecs.get("wattage")
                            + ".");
        }

        return null;
    }

    // =========================================================
    // NORMALIZAR CONECTOR
    // =========================================================

    private static String normalizePowerConnector(Object value) {

        String text = normalize(value);

        /*
         * 12V-2x6 y 12VHPWR pertenecen
         * a la familia de conectores de
         * 16 pines.
         */
        if (text.contains("12v-2x6")
                || text.contains("12v2x6")
                || text.contains("12vhpwr")) {
            return "16-pin";
        }

        if (text.contains("16-pin")
                || text.contains("16 pin")) {
            return "16-pin";
        }

        /*
         * 6+2-pin equivale al formato
         * tradicional PCIe de 8 pines.
         */
        if (text.contains("8-pin")
                || text.contains("8 pin")
                || text.contains("6+2")
                || text.contains("6 + 2")) {
            return "8-pin";
        }

        if (text.contains("6-pin")
                || text.contains("6 pin")) {
            return "6-pin";
        }

        return null;
    }

    // =========================================================
    // OBTENER CONECTORES DE LA PSU
    // =========================================================

    private static Map<String, Integer> getPowerConnectors(
            Object value) {

        Map<String, Integer> result = new java.util.HashMap<>();

        result.put("16-pin", 0);
        result.put("8-pin", 0);
        result.put("6-pin", 0);

        if (value == null) {
            return result;
        }

        String text = String.valueOf(value)
                .toLowerCase();

        // =====================================================
        // 16 PIN
        // =====================================================

        java.util.regex.Pattern sixteenPinPattern = java.util.regex.Pattern.compile(
                "(\\d+)\\s*(?:x|\\*)?\\s*(?:16-pin|16 pin|12v-2x6|12v2x6|12vhpwr)",
                java.util.regex.Pattern.CASE_INSENSITIVE);

        java.util.regex.Matcher sixteenPin = sixteenPinPattern.matcher(text);

        if (sixteenPin.find()) {

            result.put(
                    "16-pin",
                    Integer.parseInt(sixteenPin.group(1)));
        }

        // =====================================================
        // 8 PIN / 6+2
        // =====================================================

        java.util.regex.Pattern eightPinPattern = java.util.regex.Pattern.compile(
                "(\\d+)\\s*(?:x|\\*)?\\s*(?:6\\+2-pin|6\\+2|8-pin|8 pin)",
                java.util.regex.Pattern.CASE_INSENSITIVE);

        java.util.regex.Matcher eightPin = eightPinPattern.matcher(text);

        if (eightPin.find()) {

            result.put(
                    "8-pin",
                    Integer.parseInt(eightPin.group(1)));
        }

        // =====================================================
        // 6 PIN
        // =====================================================

        java.util.regex.Pattern sixPinPattern = java.util.regex.Pattern.compile(
                "(\\d+)\\s*(?:x|\\*)?\\s*(?:6-pin|6 pin)",
                java.util.regex.Pattern.CASE_INSENSITIVE);

        java.util.regex.Matcher sixPin = sixPinPattern.matcher(text);

        if (sixPin.find()) {

            result.put(
                    "6-pin",
                    Integer.parseInt(sixPin.group(1)));
        }

        return result;
    }

    // =========================================================
    // GPU ↔ PSU — CONECTORES
    // =========================================================

    public static CompatibilityIssue checkGpuPsuConnector(
            List<ProductResponse> gpus,
            ProductResponse psu) {

        if (gpus == null || psu == null) {
            return null;
        }

        if (gpus.isEmpty()) {
            return null;
        }

        Map<String, Object> psuSpecs = getSpecs(psu);

        Map<String, Integer> psuConnectors = getPowerConnectors(
                psuSpecs.get("gpuConnector"));

        // =====================================================
        // CONTADORES DE CONECTORES NECESARIOS
        // =====================================================

        int required16Pin = 0;
        int required8Pin = 0;
        int required6Pin = 0;

        boolean hasUnknownConnector = false;

        for (ProductResponse currentGpu : gpus) {

            if (currentGpu == null) {
                continue;
            }

            Map<String, Object> gpuSpecs = getSpecs(currentGpu);

            String gpuConnector = normalizePowerConnector(
                    gpuSpecs.get("powerConnector"));

            /*
             * Si la GPU no declara conector,
             * no podemos validar ese producto.
             */
            if (gpuConnector == null) {

                hasUnknownConnector = true;
                continue;
            }

            if ("16-pin".equals(gpuConnector)) {
                required16Pin++;
            }

            if ("8-pin".equals(gpuConnector)) {
                required8Pin++;
            }

            if ("6-pin".equals(gpuConnector)) {
                required6Pin++;
            }
        }

        /*
         * Si alguna GPU no declara conector,
         * no generamos una incompatibilidad
         * por información incompleta.
         */
        if (hasUnknownConnector) {
            return null;
        }

        // =====================================================
        // VALIDAR 16 PIN
        // =====================================================

        if (required16Pin > psuConnectors.get("16-pin")) {

            return createIssue(
                    List.of("gpu", "psu"),

                    "La configuración requiere "
                            + required16Pin
                            + " conector(es) de 16 pines para las GPUs seleccionadas, pero la fuente solo declara "
                            + psuConnectors.get("16-pin")
                            + ".");
        }

        // =====================================================
        // VALIDAR 8 PIN
        // =====================================================

        if (required8Pin > psuConnectors.get("8-pin")) {

            return createIssue(
                    List.of("gpu", "psu"),

                    "La configuración requiere "
                            + required8Pin
                            + " conector(es) de 8 pines para las GPUs seleccionadas, pero la fuente solo declara "
                            + psuConnectors.get("8-pin")
                            + ".");
        }

        // =====================================================
        // VALIDAR 6 PIN
        // =====================================================

        /*
         * Un conector 8-pin / 6+2 puede utilizarse
         * para alimentar una GPU que requiere
         * un conector de 6 pines.
         */
        int availableFor6Pin = psuConnectors.get("6-pin")
                + psuConnectors.get("8-pin");

        if (required6Pin > availableFor6Pin) {

            return createIssue(
                    List.of("gpu", "psu"),

                    "La configuración requiere "
                            + required6Pin
                            + " conector(es) de 6 pines para las GPUs seleccionadas, pero la fuente no declara suficientes conectores compatibles.");
        }

        return null;
    }

    private static String formatNumber(double value) {

        if (value == Math.rint(value)) {
            return String.valueOf((long) value);
        }

        return String.valueOf(value);
    }

    public static CompatibilityIssue checkBuildPsuPower(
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

        Double psuWattage = getNumber(getSpecs(psu).get("wattage"));

        if (psuWattage == null) {
            return null;
        }

        int consumption = PowerConsumptionRules.calculatePowerConsumption(
                cpu,
                gpus,
                motherboard,
                memory,
                storage,
                cooler,
                pcCase);

        if (psuWattage < consumption) {
            return createIssue(
                    List.of("build", "psu"),
                    "La configuración requiere aproximadamente "
                            + consumption
                            + "W, pero la PSU proporciona "
                            + psuWattage
                            + "W.");
        }

        return null;
    }

    public static CompatibilityIssue checkBuildPsuMargin(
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

        Double psuWattage = getNumber(getSpecs(psu).get("wattage"));

        if (psuWattage == null) {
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

        double margin = psuWattage - consumption;

        // Mantener el comportamiento del JS:
        // solo genera warning cuando el margen es menor al 20% de la potencia de la
        // PSU.
        if (margin < psuWattage * 0.20) {
            return CompatibilityIssue.builder()
                    .components(List.of("build", "psu"))
                    .message(
                            "La PSU tiene un margen de potencia reducido. "
                                    + "El consumo estimado es de "
                                    + consumption
                                    + "W y la PSU proporciona "
                                    + psuWattage
                                    + "W.")
                    .severity("warning")
                    .build();
        }

        return null;
    }
}