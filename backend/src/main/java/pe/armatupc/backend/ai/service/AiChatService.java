package pe.armatupc.backend.ai.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.openai.client.OpenAIClient;
import com.openai.core.JsonValue;
import com.openai.models.responses.FunctionTool;
import com.openai.models.responses.Response;
import com.openai.models.responses.ResponseCreateParams;
import com.openai.models.responses.ResponseFunctionToolCall;
import com.openai.models.responses.ResponseInputItem;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import pe.armatupc.backend.ai.agent.ArmaTuPcAgent;
import pe.armatupc.backend.ai.dto.AiChatResponse;
import pe.armatupc.backend.ai.tools.GetProductPricesTool;
import pe.armatupc.backend.ai.tools.SearchProductsTool;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AiChatService {

    private static final String MODEL = "gpt-5.6-luna";

    private static final int MAX_TOOL_ROUNDS = 8;

    private final OpenAIClient openAIClient;

    private final SearchProductsTool searchProductsTool;

    private final GetProductPricesTool getProductPricesTool;

    private final ObjectMapper objectMapper;

    public AiChatResponse chat(String message) {

        /*
         * ============================================================
         * PRIMERA LLAMADA
         * ============================================================
         */

        List<ResponseInputItem> initialInput = new ArrayList<>();

        initialInput.add(
                ResponseInputItem.ofMessage(
                        ResponseInputItem.Message.builder()
                                .addInputTextContent(message)
                                .role(ResponseInputItem.Message.Role.USER)
                                .build()));

        ResponseCreateParams.Builder paramsBuilder = ResponseCreateParams.builder()
                .model(MODEL)
                .instructions(ArmaTuPcAgent.INSTRUCTIONS)
                .addTool(buildSearchProductsTool())
                .addTool(buildGetProductPricesTool())
                .input(
                        ResponseCreateParams.Input.ofResponse(
                                initialInput));

        Response response = openAIClient.responses().create(
                paramsBuilder.build());

        /*
         * ============================================================
         * CICLO DE TOOL CALLING
         * ============================================================
         */

        for (int round = 0; round < MAX_TOOL_ROUNDS; round++) {

            List<ResponseInputItem> toolOutputs = new ArrayList<>();

            for (var item : response.output()) {

                if (!item.isFunctionCall()) {
                    continue;
                }

                ResponseFunctionToolCall functionCall = item.asFunctionCall();

                System.out.println(
                        ">>> TOOL SOLICITADA: "
                                + functionCall.name());

                System.out.println(
                        ">>> ARGUMENTOS: "
                                + functionCall.arguments());

                String result = executeTool(functionCall);

                System.out.println(
                        ">>> RESULTADO TOOL: "
                                + result);

                toolOutputs.add(
                        ResponseInputItem.ofFunctionCallOutput(
                                ResponseInputItem.FunctionCallOutput.builder()
                                        .callId(functionCall.callId())
                                        .output(result)
                                        .build()));
            }

            /*
             * No hubo llamadas a herramientas.
             * El agente ya tiene una respuesta final.
             */
            if (toolOutputs.isEmpty()) {
                break;
            }

            /*
             * ========================================================
             * CONTINUAR LA RESPUESTA ANTERIOR
             * ========================================================
             */

            paramsBuilder = ResponseCreateParams.builder()
                    .model(MODEL)
                    .instructions(ArmaTuPcAgent.INSTRUCTIONS)
                    .addTool(buildSearchProductsTool())
                    .addTool(buildGetProductPricesTool())
                    .previousResponseId(response.id())
                    .input(
                            ResponseCreateParams.Input.ofResponse(
                                    toolOutputs));

            response = openAIClient.responses().create(
                    paramsBuilder.build());
        }

        /*
         * ============================================================
         * EXTRAER RESPUESTA FINAL
         * ============================================================
         */

        String output = response.output().stream()
                .flatMap(item -> item.message().stream())
                .flatMap(messageItem -> messageItem.content().stream())
                .flatMap(content -> content.outputText().stream())
                .map(outputText -> outputText.text())
                .collect(Collectors.joining());

        return new AiChatResponse(output);
    }

    /*
     * ================================================================
     * TOOL: SEARCH PRODUCTS
     * ================================================================
     */

    private FunctionTool buildSearchProductsTool() {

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

    /*
     * ================================================================
     * TOOL: GET PRODUCT PRICES
     * ================================================================
     */

    private FunctionTool buildGetProductPricesTool() {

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

    /*
     * ================================================================
     * EJECUTAR TOOLS
     * ================================================================
     */

    private String executeTool(
            ResponseFunctionToolCall functionCall) {

        try {

            switch (functionCall.name()) {

                case "search_products":

                    System.out.println(
                            ">>> EJECUTANDO search_products");

                    System.out.println(
                            ">>> ARGUMENTOS RAW: "
                                    + functionCall.arguments());

                    SearchProductsArguments searchArguments = objectMapper.readValue(
                            functionCall.arguments(),
                            SearchProductsArguments.class);

                    System.out.println(
                            ">>> QUERY: "
                                    + searchArguments.query());

                    System.out.println(
                            ">>> MIN PRICE: "
                                    + searchArguments.minPrice());

                    System.out.println(
                            ">>> MAX PRICE: "
                                    + searchArguments.maxPrice());

                    System.out.println(
                            ">>> AVAILABLE: "
                                    + searchArguments.available());

                    var products = searchProductsTool.search(
                            searchArguments.query(),
                            searchArguments.minPrice(),
                            searchArguments.maxPrice(),
                            searchArguments.available());

                    System.out.println(
                            ">>> PRODUCTOS ENCONTRADOS: "
                                    + products.size());

                    return objectMapper.writeValueAsString(products);

                case "get_product_prices":

                    System.out.println(
                            ">>> EJECUTANDO get_product_prices");

                    System.out.println(
                            ">>> ARGUMENTOS RAW: "
                                    + functionCall.arguments());

                    /*
                     * ------------------------------------------------
                     * PASO 1: convertir argumentos
                     * ------------------------------------------------
                     */

                    GetProductPricesArguments priceArguments = objectMapper.readValue(
                            functionCall.arguments(),
                            GetProductPricesArguments.class);

                    System.out.println(
                            ">>> PRODUCT IDS RECIBIDOS: "
                                    + priceArguments.productIds());

                    /*
                     * ------------------------------------------------
                     * PASO 2: consultar backend
                     * ------------------------------------------------
                     */

                    var prices = getProductPricesTool.getPrices(
                            priceArguments.productIds());

                    System.out.println(
                            ">>> LISTINGS/PRECIOS ENCONTRADOS: "
                                    + prices.size());

                    /*
                     * ------------------------------------------------
                     * PASO 3: serializar resultado
                     * ------------------------------------------------
                     */

                    try {

                        String json = objectMapper.writeValueAsString(prices);

                        System.out.println(
                                ">>> JSON DE PRECIOS GENERADO:");

                        System.out.println(json);

                        return json;

                    } catch (JsonProcessingException e) {

                        System.err.println(
                                ">>> ERROR SERIALIZANDO LOS PRECIOS");

                        e.printStackTrace();

                        throw new IllegalArgumentException(
                                "No se pudo serializar el resultado de get_product_prices",
                                e);
                    }

                default:

                    throw new IllegalArgumentException(
                            "Unknown tool: "
                                    + functionCall.name());
            }

        } catch (JsonProcessingException e) {

            System.err.println(
                    ">>> ERROR PROCESANDO ARGUMENTOS DE TOOL");

            System.err.println(
                    ">>> TOOL: "
                            + functionCall.name());

            System.err.println(
                    ">>> ARGUMENTOS: "
                            + functionCall.arguments());

            e.printStackTrace();

            throw new IllegalArgumentException(
                    "Error processing tool arguments/result",
                    e);
        }
    }

    /*
     * ================================================================
     * ARGUMENTOS DE SEARCH_PRODUCTS
     * ================================================================
     */

    private record SearchProductsArguments(
            String query,
            Double minPrice,
            Double maxPrice,
            Boolean available) {
    }

    /*
     * ================================================================
     * ARGUMENTOS DE GET_PRODUCT_PRICES
     * ================================================================
     */

    private record GetProductPricesArguments(
            List<Long> productIds) {
    }
}