package pe.armatupc.backend.ai.tools.definition;

import com.openai.core.JsonValue;
import com.openai.models.responses.FunctionTool;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class SearchProductsToolDefinition {

    public FunctionTool build() {

        return FunctionTool.builder()
                .name("search_products")
                .description("""
                        Busca productos reales dentro del catálogo de ArmaTuPC.

                        La herramienta permite buscar componentes y periféricos
                        por categoría, nombre, marca, modelo y características
                        técnicas disponibles en el catálogo.

                        IMPORTANTE SOBRE query:
                        - Usa consultas cortas y específicas.
                        - Incluye la categoría cuando sea conocida.
                        - Puedes combinar la categoría con UNA o DOS características
                          relevantes.
                        - No construyas consultas con muchas condiciones técnicas
                          al mismo tiempo.
                        - Evita repetir búsquedas equivalentes.
                        - Si una búsqueda específica no devuelve resultados,
                          simplifica progresivamente la consulta.

                        EJEMPLOS CORRECTOS:
                        - "CPU Ryzen 5"
                        - "CPU Ryzen 7 7800X3D"
                        - "GPU RTX 5070"
                        - "MOTHERBOARD AM5"
                        - "MOTHERBOARD B650"
                        - "RAM DDR5"
                        - "RAM 32GB"
                        - "SSD NVMe"
                        - "PSU 750W"
                        - "CASE ATX"
                        - "REFRIGERACION CPU AM5"

                        EJEMPLOS A EVITAR:
                        - "CPU gaming AM5 Ryzen 7 Ryzen 5 7000"
                        - "memoria RAM DDR5 32GB 6000 CL30 RGB"
                        - "SSD NVMe 1TB PCIe 4.0 Kingston"
                        - "fuente poder 750W 80 Plus Gold modular"

                        Para consultas de construcción de PC, primero busca
                        candidatos razonables por categoría y características
                        principales. No es necesario encontrar el producto
                        perfecto en una sola búsqueda.

                        Los resultados devueltos por esta herramienta son la
                        fuente de verdad para los productos existentes en
                        el catálogo de ArmaTuPC.
                        """)
                .parameters(
                        FunctionTool.Parameters.builder()
                                .putAdditionalProperty(
                                        "type",
                                        JsonValue.from("object"))
                                .putAdditionalProperty(
                                        "properties",
                                        JsonValue.from(
                                                Map.of(
                                                        "query",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "string",
                                                                        "null"),
                                                                "description",
                                                                """
                                                                        Consulta corta y específica.
                                                                        Incluye la categoría y como máximo
                                                                        una o dos características importantes.

                                                                        Ejemplos:
                                                                        "CPU Ryzen 5",
                                                                        "GPU RTX 5070",
                                                                        "MOTHERBOARD AM5",
                                                                        "RAM DDR5",
                                                                        "SSD NVMe",
                                                                        "PSU 750W".
                                                                        """),

                                                        "minPrice",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "number",
                                                                        "null"),
                                                                "description",
                                                                "Precio mínimo en soles peruanos (PEN). Úsalo únicamente cuando exista un límite de precio relevante."),

                                                        "maxPrice",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "number",
                                                                        "null"),
                                                                "description",
                                                                "Precio máximo en soles peruanos (PEN). Úsalo únicamente cuando exista un límite de precio relevante."),

                                                        "available",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "boolean",
                                                                        "null"),
                                                                "description",
                                                                "Si es true, devuelve únicamente productos con al menos un listing activo y disponible."))))
                                .putAdditionalProperty(
                                        "required",
                                        JsonValue.from(
                                                List.of(
                                                        "query",
                                                        "minPrice",
                                                        "maxPrice",
                                                        "available")))
                                .putAdditionalProperty(
                                        "additionalProperties",
                                        JsonValue.from(false))
                                .build())
                .strict(true)
                .build();
    }
}