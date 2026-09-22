package pe.armatupc.backend.scraper.specification;

import java.text.Normalizer;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.springframework.stereotype.Component;

@Component
public class MotherboardSpecificationNormalizer {

    public Map<String, Object> normalize(Map<String, String> rawSpecifications) {

        Map<String, Object> specifications = new LinkedHashMap<>();

        specifications.put(
                "wifi",
                extractWifi(rawSpecifications));

        specifications.put(
                "socket",
                getIgnoreCase(rawSpecifications, "Socket"));

        specifications.put(
                "chipset",
                getIgnoreCase(rawSpecifications, "Chipset"));

        specifications.put(
                "m2Slots",
                extractM2Slots(rawSpecifications));

        specifications.put(
                "maxMemory",
                extractMaxMemory(rawSpecifications));

        specifications.put(
                "sataPorts",
                extractSataPorts(rawSpecifications));

        specifications.put(
                "formFactor",
                getIgnoreCase(rawSpecifications, "Factor de forma"));

        specifications.put(
                "memoryType",
                extractMemoryType(rawSpecifications));

        specifications.put(
                "memorySlots",
                extractMemorySlots(rawSpecifications));

        specifications.put(
                "pcieVersion",
                extractPcieVersion(rawSpecifications));

        return specifications;
    }

    // ============================================================
    // WIFI
    // ============================================================

    private Boolean extractWifi(Map<String, String> specs) {

        /*
         * Primero buscamos una especificación de red.
         */
        String value = getIgnoreCase(
                specs,
                "Conexiones de Red");

        if (value != null) {

            String text = normalizeText(value);

            if (text.contains("wifi") || text.contains("wi-fi")) {
                return true;
            }
        }

        /*
         * Algunas tiendas pueden no tener una fila específica
         * para conexiones de red.
         *
         * Como fallback revisamos todas las especificaciones.
         */
        for (String specValue : specs.values()) {

            if (specValue == null) {
                continue;
            }

            String text = normalizeText(specValue);

            if (text.contains("wifi") || text.contains("wi-fi")) {
                return true;
            }
        }

        return false;
    }

    // ============================================================
    // M.2
    // ============================================================

    private Integer extractM2Slots(Map<String, String> specs) {

        String value = getIgnoreCase(
                specs,
                "Interfaz de almacenamiento");

        if (value == null) {
            return null;
        }

        return extractNumberBefore(
                value,
                "m.2");
    }

    // ============================================================
    // SATA
    // ============================================================

    private Integer extractSataPorts(Map<String, String> specs) {

        String value = getIgnoreCase(
                specs,
                "Interfaz de almacenamiento");

        if (value == null) {
            return null;
        }

        return extractNumberBefore(
                value,
                "sata");
    }

    // ============================================================
    // MEMORY SLOTS
    // ============================================================

    private Integer extractMemorySlots(Map<String, String> specs) {

        String value = getIgnoreCase(
                specs,
                "Ranuras de memoria Ram");

        if (value == null) {
            return null;
        }

        /*
         * Ejemplos:
         *
         * x2 ranuras
         * x4 Ranuras
         * x2 SLOT
         * 2 ranuras
         */

        Matcher matcher = Pattern.compile(
                "(?i)x?\\s*(\\d+)\\s*(?:ranuras|slots|slot)").matcher(value);

        if (matcher.find()) {
            return Integer.parseInt(
                    matcher.group(1));
        }

        return null;
    }

    // ============================================================
    // MAX MEMORY
    // ============================================================

    private String extractMaxMemory(Map<String, String> specs) {

        String value = getIgnoreCase(
                specs,
                "Ranuras de memoria Ram");

        if (value == null) {
            return null;
        }

        /*
         * Ejemplos:
         *
         * Admite hasta 96 GB
         * Admite hasta 128 GB
         * Hasta 64 GB
         */

        Matcher matcher = Pattern.compile(
                "(?i)(?:hasta\\s*)(\\d+)\\s*(GB|TB)").matcher(value);

        if (matcher.find()) {

            return matcher.group(1)
                    + matcher.group(2).toUpperCase();
        }

        return null;
    }

    // ============================================================
    // MEMORY TYPE
    // ============================================================

    private String extractMemoryType(Map<String, String> specs) {

        String value = getIgnoreCase(
                specs,
                "Tipo de memoria");

        if (value == null) {
            return null;
        }

        String upper = value.toUpperCase();

        if (upper.contains("DDR5")) {
            return "DDR5";
        }

        if (upper.contains("DDR4")) {
            return "DDR4";
        }

        if (upper.contains("DDR3")) {
            return "DDR3";
        }

        if (upper.contains("DDR2")) {
            return "DDR2";
        }

        return value.trim();
    }

    // ============================================================
    // PCIe VERSION
    // ============================================================

    private String extractPcieVersion(Map<String, String> specs) {

        String value = getIgnoreCase(
                specs,
                "Ranuras de expansión");

        if (value == null) {
            return null;
        }

        /*
         * Soporta:
         *
         * PCIe 4.0
         * PCIe 3.0
         * PCI Express 4.0
         * PCI Express 3.0
         */

        Matcher matcher = Pattern.compile(
                "(?i)(?:PCIe|PCI\\s*Express)\\s*(\\d+(?:\\.\\d+)?)").matcher(value);

        if (matcher.find()) {

            return "PCIe "
                    + matcher.group(1);
        }

        return null;
    }

    // ============================================================
    // NUMBER BEFORE KEYWORD
    // ============================================================

    private Integer extractNumberBefore(
            String value,
            String keyword) {

        String normalizedValue = normalizeText(value);
        String normalizedKeyword = normalizeText(keyword);

        Matcher matcher = Pattern.compile(
                "(?i)x?\\s*(\\d+)\\s*"
                        + Pattern.quote(normalizedKeyword))
                .matcher(normalizedValue);

        if (matcher.find()) {

            return Integer.parseInt(
                    matcher.group(1));
        }

        return null;
    }

    // ============================================================
    // CASE INSENSITIVE + ACCENTS
    // ============================================================

    private String getIgnoreCase(
            Map<String, String> specs,
            String key) {

        if (specs == null || specs.isEmpty()) {
            return null;
        }

        String normalizedTarget = normalizeKey(key);

        for (Map.Entry<String, String> entry : specs.entrySet()) {

            if (entry.getKey() == null) {
                continue;
            }

            String normalizedCurrent = normalizeKey(entry.getKey());

            if (normalizedCurrent.equals(normalizedTarget)) {

                String value = entry.getValue();

                if (value == null || value.isBlank()) {
                    return null;
                }

                return value.trim();
            }
        }

        return null;
    }

    // ============================================================
    // NORMALIZE KEY
    // ============================================================

    private String normalizeKey(String value) {

        if (value == null) {
            return "";
        }

        return Normalizer
                .normalize(
                        value,
                        Normalizer.Form.NFD)
                .replaceAll(
                        "\\p{M}",
                        "")
                .trim()
                .toLowerCase();
    }

    // ============================================================
    // NORMALIZE TEXT
    // ============================================================

    private String normalizeText(String value) {

        if (value == null) {
            return "";
        }

        return Normalizer
                .normalize(
                        value,
                        Normalizer.Form.NFD)
                .replaceAll(
                        "\\p{M}",
                        "")
                .toLowerCase()
                .trim();
    }
}