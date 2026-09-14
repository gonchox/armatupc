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
                        - Usa consultas cortas, claras y específicas.
                        - Incluye la categoría cuando sea conocida.
                        - Combina la categoría con UNA o DOS características
                          principales cuando sea útil.
                        - No construyas consultas con demasiadas condiciones
                          técnicas al mismo tiempo.
                        - Evita repetir búsquedas equivalentes.
                        - Los resultados del catálogo son la fuente de verdad.

                        EJEMPLOS CORRECTOS:
                        - "CPU Ryzen 5"
                        - "CPU Ryzen 7 7800X3D"
                        - "GPU RTX 5070"
                        - "MOTHERBOARD AM5"
                        - "MOTHERBOARD B650"
                        - "RAM DDR5"
                        - "RAM 32GB"
                        - "SSD NVMe"
                        - "SSD NVMe 1TB"
                        - "PSU 750W"
                        - "CASE ATX"
                        - "REFRIGERACION CPU AM5"

                        EJEMPLOS A EVITAR:
                        - "CPU gaming AM5 Ryzen 7 Ryzen 5 7000"
                        - "memoria RAM DDR5 32GB 6000 CL30 RGB"
                        - "SSD NVMe 1TB PCIe 4.0 Kingston"
                        - "fuente poder 750W 80 Plus Gold modular"

                        ========================================================
                        FALLBACK CUANDO NO HAY RESULTADOS
                        ========================================================

                        Si una búsqueda devuelve 0 resultados, NO pruebes
                        inmediatamente muchos modelos específicos uno por uno.

                        Simplifica progresivamente la búsqueda manteniendo,
                        siempre que sea posible, la categoría del componente.

                        Ejemplo:

                        "GPU RTX 5070" -> 0 resultados
                        luego "GPU" -> buscar alternativas disponibles.

                        Otro ejemplo:

                        "CPU Ryzen 7 7800X3D" -> 0 resultados
                        luego "CPU Ryzen 7"
                        luego "CPU" si todavía no existen resultados.

                        Otro ejemplo:

                        "RAM DDR5 32GB 6000" -> 0 resultados
                        luego "RAM DDR5 32GB"
                        luego "RAM DDR5"
                        luego "RAM" si todavía no existen resultados.

                        Otro ejemplo:

                        "SSD NVMe 2TB" -> 0 resultados
                        luego "SSD NVMe"
                        luego "ALMACENAMIENTO" si todavía no existen resultados.

                        Otro ejemplo:

                        "MOTHERBOARD B650E AM5" -> 0 resultados
                        luego "MOTHERBOARD AM5"
                        luego "MOTHERBOARD" si todavía no existen resultados.

                        Otro ejemplo:

                        "PSU 850W" -> 0 resultados
                        luego "PSU" para buscar fuentes disponibles.

                        Otro ejemplo:

                        "CASE ATX" -> 0 resultados
                        luego "CASE".

                        Otro ejemplo:

                        "REFRIGERACION CPU AM5" -> 0 resultados
                        luego "REFRIGERACION CPU".

                        Esta estrategia aplica a TODOS los componentes y
                        periféricos del catálogo.

                        - Prioriza primero la categoría correcta.
                        - Después conserva las características más importantes.
                        - Elimina primero características secundarias cuando
                          sea necesario ampliar la búsqueda.
                        - No elimines una restricción crítica si todavía puede
                          mantenerse.
                        - No pruebes numerosos modelos específicos si una
                          búsqueda amplia por categoría ya devuelve candidatos
                          suficientes.

                        Para construcciones de PC, utiliza available=true
                        cuando el usuario necesite productos que puedan
                        comprarse actualmente.

                        Si una búsqueda amplia devuelve productos disponibles,
                        analiza esos resultados y selecciona la alternativa
                        más adecuada según compatibilidad, necesidades,
                        presupuesto y rendimiento.

                        Si solo existe un producto disponible que cumple
                        razonablemente una necesidad, puede utilizarse aunque
                        su precio sea elevado.

                        No inventes productos, precios, stock o características.
                        Si no existen resultados suficientes en el catálogo,
                        utiliza únicamente los productos realmente devueltos
                        por esta herramienta.

                        ========================================================
                        CONSTRUCCIÓN DE PC
                        ========================================================

                        Para consultas de construcción de PC, busca primero
                        candidatos razonables por categoría y características
                        principales.

                        Puedes realizar búsquedas de diferentes componentes
                        independientemente cuando sea necesario.

                        No es necesario encontrar el producto perfecto en una
                        sola búsqueda.

                        Una vez que existan candidatos suficientes para un
                        componente, deja de realizar búsquedas exploratorias
                        para ese componente.

                        Los resultados devueltos por esta herramienta son la
                        fuente de verdad para los productos existentes en el
                        catálogo de ArmaTuPC.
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
                                                                        Consulta corta y específica para buscar
                                                                        productos en el catálogo.

                                                                        Incluye la categoría y, cuando sea útil,
                                                                        una o dos características principales.

                                                                        Ejemplos:
                                                                        "CPU Ryzen 5",
                                                                        "GPU RTX 5070",
                                                                        "MOTHERBOARD AM5",
                                                                        "RAM DDR5",
                                                                        "SSD NVMe",
                                                                        "PSU 750W",
                                                                        "CASE ATX".

                                                                        Si la consulta devuelve 0 resultados,
                                                                        simplifica progresivamente la búsqueda
                                                                        manteniendo la categoría.

                                                                        Ejemplo:
                                                                        "GPU RTX 5070" -> "GPU".

                                                                        No pruebes muchos modelos específicos
                                                                        uno por uno cuando una búsqueda amplia
                                                                        por categoría puede encontrar alternativas.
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
                                                                "Si es true, devuelve únicamente productos con al menos un listing activo y disponible. Para construir una PC comprable actualmente, normalmente utiliza true."))))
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