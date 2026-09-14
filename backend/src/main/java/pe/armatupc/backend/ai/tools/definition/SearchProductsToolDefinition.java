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

                        Utiliza esta herramienta cuando necesites conocer
                        productos existentes en el catálogo, por ejemplo
                        procesadores, tarjetas gráficas, memorias, placas
                        madre, almacenamiento, fuentes, gabinetes u otros
                        componentes.

                        Los resultados devueltos por esta herramienta son la
                        fuente de verdad para los productos del catálogo.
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
                                                                "Texto para buscar por nombre del producto."),

                                                        "minPrice",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "number",
                                                                        "null"),
                                                                "description",
                                                                "Precio mínimo."),

                                                        "maxPrice",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "number",
                                                                        "null"),
                                                                "description",
                                                                "Precio máximo."),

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