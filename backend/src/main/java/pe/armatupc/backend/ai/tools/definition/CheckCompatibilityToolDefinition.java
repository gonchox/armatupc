package pe.armatupc.backend.ai.tools.definition;

import com.openai.core.JsonValue;
import com.openai.models.responses.FunctionTool;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class CheckCompatibilityToolDefinition {

    public FunctionTool build() {

        return FunctionTool.builder()
                .name("check_compatibility")
                .description("""
                        Valida la compatibilidad real de una configuración
                        de PC utilizando el motor de compatibilidad de ArmaTuPC.

                        Utiliza esta herramienta cuando necesites determinar
                        si los componentes seleccionados son compatibles entre
                        sí.

                        Antes de utilizar esta herramienta debes conocer los
                        IDs reales de los productos mediante search_products.

                        Esta herramienta valida CPU, motherboard, cooler,
                        memoria RAM, almacenamiento, GPU, case y PSU.

                        La memoria RAM, almacenamiento y GPU pueden contener
                        múltiples IDs.

                        Nunca determines la compatibilidad únicamente por
                        conocimiento general si puedes utilizar esta
                        herramienta. El resultado del motor es la fuente de
                        verdad para la compatibilidad.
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
                                                        "cpuProductId",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "integer",
                                                                        "null"),
                                                                "description",
                                                                "ID del procesador."),

                                                        "motherboardProductId",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "integer",
                                                                        "null"),
                                                                "description",
                                                                "ID de la motherboard."),

                                                        "coolerProductId",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "integer",
                                                                        "null"),
                                                                "description",
                                                                "ID del cooler del CPU."),

                                                        "memoryProductIds",
                                                        Map.of(
                                                                "type",
                                                                "array",
                                                                "items",
                                                                Map.of(
                                                                        "type",
                                                                        "integer"),
                                                                "description",
                                                                "IDs de los módulos o kits de memoria RAM."),

                                                        "storageProductIds",
                                                        Map.of(
                                                                "type",
                                                                "array",
                                                                "items",
                                                                Map.of(
                                                                        "type",
                                                                        "integer"),
                                                                "description",
                                                                "IDs de las unidades de almacenamiento."),

                                                        "gpuProductIds",
                                                        Map.of(
                                                                "type",
                                                                "array",
                                                                "items",
                                                                Map.of(
                                                                        "type",
                                                                        "integer"),
                                                                "description",
                                                                "IDs de las tarjetas gráficas."),

                                                        "caseProductId",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "integer",
                                                                        "null"),
                                                                "description",
                                                                "ID del gabinete."),

                                                        "psuProductId",
                                                        Map.of(
                                                                "type",
                                                                List.of(
                                                                        "integer",
                                                                        "null"),
                                                                "description",
                                                                "ID de la fuente de poder."))))

                                .putAdditionalProperty(
                                        "required",
                                        JsonValue.from(
                                                List.of(
                                                        "cpuProductId",
                                                        "motherboardProductId",
                                                        "coolerProductId",
                                                        "memoryProductIds",
                                                        "storageProductIds",
                                                        "gpuProductIds",
                                                        "caseProductId",
                                                        "psuProductId")))

                                .putAdditionalProperty(
                                        "additionalProperties",
                                        JsonValue.from(false))

                                .build())
                .strict(true)
                .build();
    }
}