package pe.armatupc.backend.compatibility.rules;

import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityIssue;

import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class CompatibilityHelpers {

    private static final Pattern NUMBER_PATTERN = Pattern.compile("-?\\d+(?:\\.\\d+)?");

    private CompatibilityHelpers() {
    }

    public static Map<String, Object> getSpecs(ProductResponse product) {
        if (product == null || product.getSpecifications() == null) {
            return Map.of();
        }

        return product.getSpecifications();
    }

    public static Double getNumber(Object value) {
        if (value == null || value.toString().isBlank()) {
            return null;
        }

        if (value instanceof Number number) {
            return number.doubleValue();
        }

        String normalized = value.toString()
                .trim()
                .replace(",", ".");

        Matcher matcher = NUMBER_PATTERN.matcher(normalized);

        if (matcher.find()) {
            try {
                return Double.parseDouble(matcher.group());
            } catch (NumberFormatException e) {
                return null;
            }
        }

        return null;
    }

    public static String normalize(Object value) {
        if (value == null) {
            return "";
        }

        return value.toString()
                .trim()
                .toLowerCase();
    }

    public static List<Object> toArray(Object value) {
        if (value == null) {
            return List.of();
        }

        if (value instanceof List<?> list) {
            return List.copyOf(list);
        }

        return List.of(value);
    }

    public static boolean arrayIncludesNormalized(
            List<?> array,
            Object value) {
        String normalizedValue = normalize(value);

        return array.stream()
                .map(CompatibilityHelpers::normalize)
                .anyMatch(normalizedValue::equals);
    }

    public static Double getGB(Object value) {
        if (value == null) {
            return null;
        }

        Double number = getNumber(value);

        if (number != null && value instanceof Number) {
            return number;
        }

        if (value instanceof String string) {
            String normalized = string.trim().toLowerCase();

            try {
                if (normalized.endsWith("tb")) {
                    return Double.parseDouble(
                            normalized.replace("tb", "").trim()) * 1024;
                }

                if (normalized.endsWith("gb")) {
                    return Double.parseDouble(
                            normalized.replace("gb", "").trim());
                }

                if (normalized.endsWith("mb")) {
                    return Double.parseDouble(
                            normalized.replace("mb", "").trim()) / 1024;
                }
            } catch (NumberFormatException e) {
                return null;
            }
        }

        return null;
    }

    public static CompatibilityIssue createIssue(
            List<String> components,
            String message) {
        return CompatibilityIssue.builder()
                .components(components)
                .message(message)
                .severity("error")
                .build();
    }
}