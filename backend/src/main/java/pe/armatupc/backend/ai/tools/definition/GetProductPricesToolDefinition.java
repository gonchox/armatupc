package pe.armatupc.backend.ai.tools.definition;

import com.openai.core.JsonValue;
import com.openai.models.responses.FunctionTool;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class GetProductPricesToolDefinition {

    public FunctionTool build() {

        return FunctionTool.builder()
                .name("get_product_prices")
                .description("""
                        Obtiene los mejores precios reales disponibles para
                        una lista de productos del catálogo de ArmaTuPC.

                        Utiliza esta herramienta después de identificar
                        productos concretos cuando necesites conocer sus
                        precios, moneda, tienda, stock, disponibilidad y
                        otros datos del listing.

                        Los precios y datos devueltos por esta herramienta
                        son la fuente de verdad.

                        Nunca inventes precios ni disponibilidad.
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
                                                        "productIds",
                                                        Map.of(
                                                                "type",
                                                                "array",
                                                                "items",
                                                                Map.of(
                                                                        "type",
                                                                        "integer"),
                                                                "minItems",
                                                                1,
                                                                "description",
                                                                "IDs de los productos para los cuales se desea obtener el mejor precio."))))

                                .putAdditionalProperty(
                                        "required",
                                        JsonValue.from(
                                                List.of("productIds")))

                                .putAdditionalProperty(
                                        "additionalProperties",
                                        JsonValue.from(false))

                                .build())
                .strict(true)
                .build();
    }
}