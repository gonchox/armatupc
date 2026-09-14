package pe.armatupc.backend.ai.tools;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import pe.armatupc.backend.catalog.dto.request.ProductFilterRequest;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.catalog.service.ProductService;

import java.util.List;
import java.util.Locale;

@Component
@RequiredArgsConstructor
public class SearchProductsTool {

    private final ProductService productService;

    public List<ProductResponse> search(
            String query,
            Double minPrice,
            Double maxPrice,
            Boolean available) {

        String normalizedQuery = normalizeQuery(query);

        System.out.println(
                ">>> QUERY ORIGINAL: " + query);

        System.out.println(
                ">>> QUERY NORMALIZADA: " + normalizedQuery);

        ProductFilterRequest filter = ProductFilterRequest.builder()
                .query(normalizedQuery)
                .minPrice(minPrice)
                .maxPrice(maxPrice)
                .available(
                        available != null && available)
                .page(0)
                .size(20)
                .sort("name")
                .direction("asc")
                .build();

        List<ProductResponse> results = productService
                .findProductsWithDetails(filter)
                .getContent();

        System.out.println(
                ">>> RESULTADOS ENCONTRADOS: " + results.size());

        return results;
    }

    // =========================================================
    // NORMALIZACIÓN DE CONSULTA
    // =========================================================

    private String normalizeQuery(String query) {

        if (query == null || query.isBlank()) {
            return query;
        }

        String normalized = query
                .trim()
                .toLowerCase(Locale.ROOT);

        // =========================================================
        // CPU
        // =========================================================

        if (containsAny(
                normalized,
                "procesador",
                "procesadores",
                "microprocesador",
                "microprocesadores")) {

            normalized = removeTerms(
                    normalized,
                    "procesador",
                    "procesadores",
                    "microprocesador",
                    "microprocesadores");

            return addCategory(
                    "CPU",
                    normalized);
        }

        // Si ya viene como CPU, conservamos el resto
        if (containsAny(normalized, "cpu")) {
            return normalized;
        }

        // =========================================================
        // GPU
        // =========================================================

        if (containsAny(
                normalized,
                "tarjeta gráfica",
                "tarjeta grafica",
                "tarjetas gráficas",
                "tarjetas graficas",
                "gráfica",
                "grafica",
                "gráficas",
                "graficas")) {

            normalized = removeTerms(
                    normalized,
                    "tarjeta gráfica",
                    "tarjeta grafica",
                    "tarjetas gráficas",
                    "tarjetas graficas",
                    "gráfica",
                    "grafica",
                    "gráficas",
                    "graficas");

            return addCategory(
                    "GPU",
                    normalized);
        }

        if (containsAny(normalized, "gpu")) {
            return normalized;
        }

        // =========================================================
        // RAM
        // =========================================================

        if (containsAny(
                normalized,
                "memoria ram",
                "memorias ram")) {

            normalized = removeTerms(
                    normalized,
                    "memoria ram",
                    "memorias ram");

            return addCategory(
                    "RAM",
                    normalized);
        }

        if (containsAny(
                normalized,
                "memoria",
                "memorias")) {

            normalized = removeTerms(
                    normalized,
                    "memoria",
                    "memorias");

            return addCategory(
                    "RAM",
                    normalized);
        }

        if (containsAny(normalized, "ram")) {
            return normalized;
        }

        // =========================================================
        // MOTHERBOARD
        // =========================================================

        if (containsAny(
                normalized,
                "placa madre",
                "placas madre",
                "placa base")) {

            normalized = removeTerms(
                    normalized,
                    "placa madre",
                    "placas madre",
                    "placa base");

            return addCategory(
                    "MOTHERBOARD",
                    normalized);
        }

        if (containsAny(
                normalized,
                "motherboard",
                "motherboards")) {

            normalized = removeTerms(
                    normalized,
                    "motherboard",
                    "motherboards");

            return addCategory(
                    "MOTHERBOARD",
                    normalized);
        }

        // =========================================================
        // CASE
        // =========================================================

        if (containsAny(
                normalized,
                "gabinete",
                "gabinetes",
                "torre",
                "chasis")) {

            normalized = removeTerms(
                    normalized,
                    "gabinete",
                    "gabinetes",
                    "torre",
                    "chasis");

            return addCategory(
                    "CASE",
                    normalized);
        }

        if (containsAny(
                normalized,
                "case",
                "cases")) {

            return normalized;
        }

        // =========================================================
        // PSU
        // =========================================================

        if (containsAny(
                normalized,
                "fuente de poder",
                "fuente de alimentación",
                "fuente de alimentacion")) {

            normalized = removeTerms(
                    normalized,
                    "fuente de poder",
                    "fuente de alimentación",
                    "fuente de alimentacion");

            return addCategory(
                    "PSU",
                    normalized);
        }

        if (containsAny(
                normalized,
                "fuente",
                "fuentes")) {

            normalized = removeTerms(
                    normalized,
                    "fuente",
                    "fuentes");

            return addCategory(
                    "PSU",
                    normalized);
        }

        if (containsAny(normalized, "psu")) {
            return normalized;
        }

        // =========================================================
        // ALMACENAMIENTO
        // =========================================================

        if (containsAny(
                normalized,
                "unidad de almacenamiento",
                "unidades de almacenamiento",
                "almacenamiento",
                "almacenamientos")) {

            normalized = removeTerms(
                    normalized,
                    "unidad de almacenamiento",
                    "unidades de almacenamiento",
                    "almacenamiento",
                    "almacenamientos");

            return addCategory(
                    "ALMACENAMIENTO",
                    normalized);
        }

        if (containsAny(
                normalized,
                "disco",
                "discos")) {

            normalized = removeTerms(
                    normalized,
                    "disco",
                    "discos");

            return addCategory(
                    "ALMACENAMIENTO",
                    normalized);
        }

        if (containsAny(
                normalized,
                "ssd",
                "ssds",
                "hdd",
                "hdds")) {

            return normalized;
        }

        // =========================================================
        // REFRIGERACIÓN CPU
        // =========================================================

        if (containsAny(
                normalized,
                "refrigeración cpu",
                "refrigeracion cpu")) {

            normalized = removeTerms(
                    normalized,
                    "refrigeración cpu",
                    "refrigeracion cpu");

            return addCategory(
                    "REFRIGERACION CPU",
                    normalized);
        }

        if (containsAny(
                normalized,
                "refrigeración",
                "refrigeracion",
                "cooler",
                "coolers",
                "disipador",
                "disipadores",
                "enfriamiento")) {

            normalized = removeTerms(
                    normalized,
                    "refrigeración",
                    "refrigeracion",
                    "cooler",
                    "coolers",
                    "disipador",
                    "disipadores",
                    "enfriamiento");

            return addCategory(
                    "REFRIGERACION CPU",
                    normalized);
        }

        // =========================================================
        // MONITOR
        // =========================================================

        if (containsAny(
                normalized,
                "monitor",
                "monitores",
                "pantalla",
                "pantallas")) {

            normalized = removeTerms(
                    normalized,
                    "monitor",
                    "monitores",
                    "pantalla",
                    "pantallas");

            return addCategory(
                    "MONITOR",
                    normalized);
        }

        // =========================================================
        // UPS
        // =========================================================

        if (containsAny(
                normalized,
                "sistema ups")) {

            normalized = removeTerms(
                    normalized,
                    "sistema ups");

            return addCategory(
                    "UPS",
                    normalized);
        }

        if (containsAny(
                normalized,
                "respaldo eléctrico",
                "respaldo electrico")) {

            normalized = removeTerms(
                    normalized,
                    "respaldo eléctrico",
                    "respaldo electrico");

            return addCategory(
                    "UPS",
                    normalized);
        }

        if (containsAny(normalized, "ups")) {
            return normalized;
        }

        // =========================================================
        // MOUSE
        // =========================================================

        if (containsAny(
                normalized,
                "ratón",
                "raton",
                "ratones")) {

            normalized = removeTerms(
                    normalized,
                    "ratón",
                    "raton",
                    "ratones");

            return addCategory(
                    "MOUSE",
                    normalized);
        }

        if (containsAny(normalized, "mouse")) {
            return normalized;
        }

        // =========================================================
        // SIN CATEGORÍA
        // =========================================================

        return query;
    }

    // =========================================================
    // AGREGAR CATEGORÍA SIN PERDER LA CONSULTA
    // =========================================================

    private String addCategory(
            String category,
            String remainingQuery) {

        String cleaned = remainingQuery
                .replaceAll("\\s+", " ")
                .trim();

        if (cleaned.isBlank()) {
            return category;
        }

        return category + " " + cleaned;
    }

    // =========================================================
    // ELIMINAR TÉRMINOS
    // =========================================================

    private String removeTerms(
            String value,
            String... terms) {

        String result = value;

        for (String term : terms) {

            result = result.replace(
                    term,
                    " ");
        }

        return result
                .replaceAll("\\s+", " ")
                .trim();
    }

    // =========================================================
    // CONTIENE ALGÚN TÉRMINO
    // =========================================================

    private boolean containsAny(
            String value,
            String... terms) {

        for (String term : terms) {

            if (value.contains(term)) {
                return true;
            }
        }

        return false;
    }
}