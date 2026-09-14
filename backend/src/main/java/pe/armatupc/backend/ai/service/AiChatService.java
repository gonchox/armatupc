package pe.armatupc.backend.ai.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.openai.client.OpenAIClient;
import com.openai.models.responses.Response;
import com.openai.models.responses.ResponseCreateParams;
import com.openai.models.responses.ResponseFunctionToolCall;
import com.openai.models.responses.ResponseInputItem;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import pe.armatupc.backend.ai.agent.ArmaTuPcAgent;
import pe.armatupc.backend.ai.dto.AiChatResponse;
import pe.armatupc.backend.ai.tools.AiToolExecutor;
import pe.armatupc.backend.ai.tools.definition.CheckCompatibilityToolDefinition;
import pe.armatupc.backend.ai.tools.definition.GetProductPricesToolDefinition;
import pe.armatupc.backend.ai.tools.definition.SearchProductsToolDefinition;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.catalog.service.ProductService;
import pe.armatupc.backend.store.dto.response.ListingResponse;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AiChatService {

    private static final String MODEL = "gpt-5.6-luna";

    private static final int MAX_TOOL_ROUNDS = 8;

    /*
     * ============================================================
     * MEMORIA DE CONVERSACIONES
     * ============================================================
     *
     * conversationId -> último Response ID de OpenAI
     *
     * Esto permite continuar una conversación entre diferentes
     * requests HTTP.
     *
     * Esta memoria vive mientras la aplicación esté ejecutándose.
     * Más adelante podemos moverla a Redis o PostgreSQL.
     */
    private final Map<String, String> conversationResponses = new ConcurrentHashMap<>();

    private final OpenAIClient openAIClient;

    private final SearchProductsToolDefinition searchProductsToolDefinition;

    private final GetProductPricesToolDefinition getProductPricesToolDefinition;

    private final CheckCompatibilityToolDefinition checkCompatibilityToolDefinition;

    private final AiToolExecutor aiToolExecutor;

    /*
     * ============================================================
     * NUEVO
     * ============================================================
     *
     * Utilizamos el servicio existente del catálogo para recuperar
     * los productos reales que la IA seleccionó.
     */
    private final ProductService productService;

    /*
     * ObjectMapper ya existe en el proyecto y también es utilizado
     * por AiToolExecutor.
     *
     * Aquí lo utilizamos para:
     *
     * - Leer los argumentos de check_compatibility
     * - Leer el resultado de compatibilidad
     * - Convertir ProductResponse a Map
     * - Convertir ListingResponse a Map
     */
    private final ObjectMapper objectMapper;

    public AiChatResponse chat(
            String conversationId,
            String message) {

        long totalStart = System.currentTimeMillis();

        /*
         * ============================================================
         * VARIABLES PARA RECOMENDACIÓN DEL BUILDER
         * ============================================================
         *
         * Se mantienen durante toda la ejecución de la consulta.
         *
         * La IA puede hacer varios rounds de tools, por lo que no
         * debemos intentar construir el build después de un único
         * search_products.
         */
        CheckCompatibilityArguments finalBuildArguments = null;

        boolean finalBuildCompatible = false;

        /*
         * ============================================================
         * GENERAR CONVERSATION ID SI NO EXISTE
         * ============================================================
         */

        if (conversationId == null || conversationId.isBlank()) {

            conversationId = UUID.randomUUID().toString();

            System.out.println();
            System.out.println(">>> NUEVA CONVERSACIÓN GENERADA");
            System.out.println(">>> Conversation ID: " + conversationId);

        } else {

            System.out.println();
            System.out.println(">>> CONVERSACIÓN EXISTENTE");
            System.out.println(">>> Conversation ID: " + conversationId);
        }

        /*
         * ============================================================
         * LOG INICIAL
         * ============================================================
         */

        System.out.println();
        System.out.println("============================================================");
        System.out.println("                    NUEVA CONSULTA AI");
        System.out.println("============================================================");
        System.out.println(">>> MODELO: " + MODEL);
        System.out.println(">>> CONVERSATION ID: " + conversationId);
        System.out.println(">>> MENSAJE: " + message);

        /*
         * ============================================================
         * RECUPERAR RESPONSE ID ANTERIOR
         * ============================================================
         */

        String previousResponseId = conversationResponses.get(conversationId);

        if (previousResponseId != null) {

            System.out.println();
            System.out.println(">>> CONTEXTO ANTERIOR ENCONTRADO");
            System.out.println(">>> Previous Response ID: "
                    + previousResponseId);

        } else {

            System.out.println();
            System.out.println(">>> NO EXISTE CONTEXTO ANTERIOR");
            System.out.println(">>> ESTA ES LA PRIMERA CONSULTA");
        }

        /*
         * ============================================================
         * INPUT DEL USUARIO
         * ============================================================
         */

        List<ResponseInputItem> userInput = List.of(
                ResponseInputItem.ofMessage(
                        ResponseInputItem.Message.builder()
                                .addInputTextContent(message)
                                .role(ResponseInputItem.Message.Role.USER)
                                .build()));

        /*
         * ============================================================
         * PRIMERA LLAMADA A OPENAI
         * ============================================================
         */

        ResponseCreateParams.Builder paramsBuilder = createResponseBuilder()
                .input(
                        ResponseCreateParams.Input.ofResponse(
                                userInput));

        if (previousResponseId != null) {

            paramsBuilder.previousResponseId(
                    previousResponseId);
        }

        long openAiStart = System.currentTimeMillis();

        Response response = openAIClient.responses().create(
                paramsBuilder.build());

        long openAiTime = System.currentTimeMillis() - openAiStart;

        System.out.println();
        System.out.println("------------------------------------------------------------");
        System.out.println("OPENAI - LLAMADA INICIAL");
        System.out.println(">>> Tiempo: " + openAiTime + " ms");
        System.out.println(">>> Response ID: " + response.id());
        System.out.println("------------------------------------------------------------");

        /*
         * ============================================================
         * CICLO DE TOOL CALLING
         * ============================================================
         */

        int totalToolCalls = 0;
        int totalRounds = 0;

        for (int round = 0; round < MAX_TOOL_ROUNDS; round++) {

            totalRounds = round + 1;

            System.out.println();
            System.out.println("============================================================");
            System.out.println(
                    "                    TOOL ROUND "
                            + totalRounds);
            System.out.println("============================================================");

            List<ResponseInputItem> toolOutputs = new ArrayList<>();

            int toolsThisRound = 0;

            for (var item : response.output()) {

                if (!item.isFunctionCall()) {
                    continue;
                }

                toolsThisRound++;
                totalToolCalls++;

                ResponseFunctionToolCall functionCall = item.asFunctionCall();

                System.out.println();
                System.out.println(
                        ">>> TOOL SOLICITADA: "
                                + functionCall.name());

                System.out.println(
                        ">>> ARGUMENTOS: "
                                + functionCall.arguments());

                /*
                 * ====================================================
                 * CAPTURAR CONFIGURACIÓN FINAL
                 * ====================================================
                 *
                 * Antes de ejecutar el tool capturamos los argumentos
                 * de check_compatibility.
                 *
                 * Estos son los IDs que realmente seleccionó la IA.
                 */
                if ("check_compatibility".equals(
                        functionCall.name())) {

                    try {

                        finalBuildArguments = objectMapper.readValue(
                                functionCall.arguments(),
                                CheckCompatibilityArguments.class);

                        System.out.println();
                        System.out.println(
                                ">>> CONFIGURACIÓN PARA BUILDER CAPTURADA");

                        System.out.println(
                                ">>> CPU ID: "
                                        + finalBuildArguments.cpuProductId());

                        System.out.println(
                                ">>> MOTHERBOARD ID: "
                                        + finalBuildArguments.motherboardProductId());

                        System.out.println(
                                ">>> COOLER ID: "
                                        + finalBuildArguments.coolerProductId());

                        System.out.println(
                                ">>> MEMORY IDS: "
                                        + finalBuildArguments.memoryProductIds());

                        System.out.println(
                                ">>> STORAGE IDS: "
                                        + finalBuildArguments.storageProductIds());

                        System.out.println(
                                ">>> GPU IDS: "
                                        + finalBuildArguments.gpuProductIds());

                        System.out.println(
                                ">>> CASE ID: "
                                        + finalBuildArguments.caseProductId());

                        System.out.println(
                                ">>> PSU ID: "
                                        + finalBuildArguments.psuProductId());

                    } catch (Exception e) {

                        System.err.println(
                                ">>> ERROR CAPTURANDO CONFIGURACIÓN "
                                        + "DE BUILDER");

                        e.printStackTrace();
                    }
                }

                /*
                 * ====================================================
                 * MEDIR TOOL
                 * ====================================================
                 */

                long toolStart = System.currentTimeMillis();

                String result = aiToolExecutor.execute(functionCall);

                long toolTime = System.currentTimeMillis()
                        - toolStart;

                System.out.println(
                        ">>> TIEMPO TOOL: "
                                + toolTime
                                + " ms");

                System.out.println(
                        ">>> RESULTADO TOOL: "
                                + result);

                /*
                 * ====================================================
                 * VERIFICAR RESULTADO DE COMPATIBILIDAD
                 * ====================================================
                 *
                 * Solo consideraremos el build recomendado si el
                 * motor real de compatibilidad dice:
                 *
                 * compatible = true
                 */
                if ("check_compatibility".equals(
                        functionCall.name())) {

                    try {

                        Map<String, Object> compatibility = objectMapper.readValue(
                                result,
                                new TypeReference<Map<String, Object>>() {
                                });

                        Object compatibleValue = compatibility.get("compatible");

                        finalBuildCompatible = Boolean.TRUE.equals(
                                compatibleValue);

                        System.out.println();
                        System.out.println(
                                ">>> COMPATIBILIDAD FINAL: "
                                        + finalBuildCompatible);

                    } catch (Exception e) {

                        System.err.println(
                                ">>> ERROR LEYENDO RESULTADO "
                                        + "DE COMPATIBILIDAD");

                        e.printStackTrace();

                        finalBuildCompatible = false;
                    }
                }

                toolOutputs.add(
                        ResponseInputItem.ofFunctionCallOutput(
                                ResponseInputItem.FunctionCallOutput
                                        .builder()
                                        .callId(
                                                functionCall.callId())
                                        .output(result)
                                        .build()));
            }

            System.out.println();
            System.out.println(
                    ">>> TOOLS EN ESTE ROUND: "
                            + toolsThisRound);

            System.out.println(
                    ">>> TOOLS ACUMULADAS: "
                            + totalToolCalls);

            /*
             * ========================================================
             * NO HAY MÁS TOOLS
             * ========================================================
             */

            if (toolOutputs.isEmpty()) {

                System.out.println();
                System.out.println(
                        ">>> NO HAY MÁS TOOLS.");

                System.out.println(
                        ">>> RESPUESTA FINAL GENERADA.");

                break;
            }

            /*
             * ========================================================
             * CONTINUAR LA RESPUESTA ANTERIOR
             * ========================================================
             */

            paramsBuilder = createResponseBuilder()
                    .previousResponseId(
                            response.id())
                    .input(
                            ResponseCreateParams.Input
                                    .ofResponse(
                                            toolOutputs));

            System.out.println();
            System.out.println(
                    ">>> ENVIANDO RESULTADOS DE TOOLS "
                            + "A OPENAI...");

            openAiStart = System.currentTimeMillis();

            response = openAIClient.responses().create(
                    paramsBuilder.build());

            openAiTime = System.currentTimeMillis()
                    - openAiStart;

            System.out.println(
                    ">>> TIEMPO OPENAI ROUND "
                            + totalRounds
                            + ": "
                            + openAiTime
                            + " ms");

            System.out.println(
                    ">>> NUEVO RESPONSE ID: "
                            + response.id());
        }

        /*
         * ============================================================
         * GUARDAR ÚLTIMO RESPONSE ID
         * ============================================================
         */

        conversationResponses.put(
                conversationId,
                response.id());

        System.out.println();
        System.out.println(
                ">>> CONTEXTO GUARDADO");

        System.out.println(
                ">>> Conversation ID: "
                        + conversationId);

        System.out.println(
                ">>> Último Response ID: "
                        + response.id());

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

        /*
         * ============================================================
         * CONSTRUIR RECOMMENDED BUILD
         * ============================================================
         *
         * Solo se genera cuando:
         *
         * 1. La IA realmente utilizó check_compatibility.
         * 2. Tenemos los IDs seleccionados.
         * 3. El motor de compatibilidad respondió compatible=true.
         *
         * Si es una conversación normal, queda null.
         */
        Map<String, Object> recommendedBuild = null;

        if (finalBuildArguments != null
                && finalBuildCompatible) {

            try {

                System.out.println();
                System.out.println(
                        "============================================================");
                System.out.println(
                        "              CONSTRUYENDO RECOMMENDED BUILD");
                System.out.println(
                        "============================================================");

                recommendedBuild = buildRecommendedBuild(
                        finalBuildArguments);

                System.out.println();
                System.out.println(
                        ">>> RECOMMENDED BUILD GENERADO");

                System.out.println(
                        objectMapper.writeValueAsString(
                                recommendedBuild));

            } catch (Exception e) {

                System.err.println();
                System.err.println(
                        ">>> ERROR CONSTRUYENDO "
                                + "RECOMMENDED BUILD");

                e.printStackTrace();

                /*
                 * Si por alguna razón no podemos recuperar todos
                 * los productos/precios, no enviamos un build
                 * incompleto al frontend.
                 */
                recommendedBuild = null;
            }

        } else {

            System.out.println();
            System.out.println(
                    ">>> NO SE GENERA RECOMMENDED BUILD");

            if (finalBuildArguments == null) {

                System.out.println(
                        ">>> Motivo: no hubo "
                                + "check_compatibility");

            } else {

                System.out.println(
                        ">>> Motivo: la configuración "
                                + "no fue compatible");
            }
        }

        /*
         * ============================================================
         * RESUMEN DE TIEMPOS
         * ============================================================
         */

        long totalTime = System.currentTimeMillis()
                - totalStart;

        System.out.println();
        System.out.println(
                "============================================================");
        System.out.println(
                "                    RESUMEN AI");
        System.out.println(
                "============================================================");

        System.out.println(
                ">>> CONVERSATION ID: "
                        + conversationId);

        System.out.println(
                ">>> ROUNDS TOTALES: "
                        + totalRounds);

        System.out.println(
                ">>> TOOL CALLS TOTALES: "
                        + totalToolCalls);

        System.out.println(
                ">>> TIEMPO TOTAL: "
                        + totalTime
                        + " ms");

        System.out.println(
                ">>> TIEMPO TOTAL: "
                        + (totalTime / 1000.0)
                        + " segundos");

        System.out.println(
                ">>> RECOMMENDED BUILD: "
                        + (recommendedBuild != null
                                ? "GENERADO"
                                : "NO"));

        System.out.println(
                "============================================================");

        System.out.println();

        /*
         * ============================================================
         * RESPUESTA
         * ============================================================
         */

        return new AiChatResponse(
                conversationId,
                output,
                recommendedBuild);
    }

    /*
     * ================================================================
     * CONSTRUIR BUILD PARA EL FRONTEND
     * ================================================================
     *
     * Recupera los productos reales desde el catálogo y les agrega
     * el mejor precio disponible.
     *
     * El resultado utiliza exactamente la estructura que espera
     * el Builder:
     *
     * cpu
     * cooler
     * motherboard
     * memory[]
     * storage[]
     * gpu[]
     * case
     * psu
     *
     * Los periféricos quedan fuera porque la IA no los selecciona
     * mediante check_compatibility.
     */
    private Map<String, Object> buildRecommendedBuild(
            CheckCompatibilityArguments arguments) {

        Map<String, Object> build = new LinkedHashMap<>();

        /*
         * ============================================================
         * CPU
         * ============================================================
         */

        build.put(
                "cpu",
                createBuilderProduct(
                        arguments.cpuProductId()));

        /*
         * ============================================================
         * COOLER
         * ============================================================
         */

        build.put(
                "cooler",
                createBuilderProduct(
                        arguments.coolerProductId()));

        /*
         * ============================================================
         * MOTHERBOARD
         * ============================================================
         */

        build.put(
                "motherboard",
                createBuilderProduct(
                        arguments.motherboardProductId()));

        /*
         * ============================================================
         * MEMORY
         * ============================================================
         */

        List<Map<String, Object>> memory = new ArrayList<>();

        if (arguments.memoryProductIds() != null) {

            for (Long productId : arguments.memoryProductIds()) {

                memory.add(
                        createBuilderProduct(productId));
            }
        }

        build.put("memory", memory);

        /*
         * ============================================================
         * STORAGE
         * ============================================================
         */

        List<Map<String, Object>> storage = new ArrayList<>();

        if (arguments.storageProductIds() != null) {

            for (Long productId : arguments.storageProductIds()) {

                storage.add(
                        createBuilderProduct(productId));
            }
        }

        build.put("storage", storage);

        /*
         * ============================================================
         * GPU
         * ============================================================
         */

        List<Map<String, Object>> gpu = new ArrayList<>();

        if (arguments.gpuProductIds() != null) {

            for (Long productId : arguments.gpuProductIds()) {

                gpu.add(
                        createBuilderProduct(productId));
            }
        }

        build.put("gpu", gpu);

        /*
         * ============================================================
         * CASE
         * ============================================================
         */

        build.put(
                "case",
                createBuilderProduct(
                        arguments.caseProductId()));

        /*
         * ============================================================
         * PSU
         * ============================================================
         */

        build.put(
                "psu",
                createBuilderProduct(
                        arguments.psuProductId()));

        /*
         * ============================================================
         * COMPONENTES OPCIONALES
         * ============================================================
         *
         * El chatbot actualmente no los selecciona para el build
         * principal.
         */
        build.put("monitor", null);
        build.put("keyboard", null);
        build.put("mouse", null);
        build.put("ups", null);

        return build;
    }

    /*
     * ================================================================
     * CREAR PRODUCTO PARA BUILDER
     * ================================================================
     *
     * Recupera:
     *
     * - Producto real
     * - Mejor precio real
     * - Tienda
     * - URL
     * - Stock
     * - Disponibilidad
     *
     * Luego devuelve un Map que puede viajar directamente
     * en JSON hacia React.
     */
    private Map<String, Object> createBuilderProduct(
            Long productId) {

        if (productId == null) {

            throw new IllegalArgumentException(
                    "Product ID no puede ser null");
        }

        ProductResponse product = productService.findById(productId);

        if (product == null) {

            throw new IllegalStateException(
                    "No se encontró el producto "
                            + productId);
        }

        /*
         * Convertimos ProductResponse a Map para no depender de
         * los getters concretos de todos sus campos.
         */
        Map<String, Object> productMap = objectMapper.convertValue(
                product,
                new TypeReference<Map<String, Object>>() {
                });

        /*
         * ============================================================
         * OBTENER MEJOR PRECIO
         * ============================================================
         */

        List<ListingResponse> listings = productService.getBestPrices(
                List.of(productId));

        if (listings == null
                || listings.isEmpty()) {

            throw new IllegalStateException(
                    "No existe un precio disponible para "
                            + "el producto "
                            + productId);
        }

        /*
         * El servicio getBestPrices devuelve los mejores listings.
         *
         * Buscamos el listing correspondiente al producto.
         */
        ListingResponse selectedListing = null;

        for (ListingResponse listing : listings) {

            Map<String, Object> listingMap = objectMapper.convertValue(
                    listing,
                    new TypeReference<Map<String, Object>>() {
                    });

            Object listingProductId = listingMap.get("productId");

            if (listingProductId != null
                    && String.valueOf(listingProductId)
                            .equals(String.valueOf(productId))) {

                selectedListing = listing;

                break;
            }
        }

        if (selectedListing == null) {

            throw new IllegalStateException(
                    "No se encontró listing para "
                            + "el producto "
                            + productId);
        }

        /*
         * Convertimos el listing a Map.
         */
        Map<String, Object> listingMap = objectMapper.convertValue(
                selectedListing,
                new TypeReference<Map<String, Object>>() {
                });

        /*
         * ============================================================
         * AGREGAR INFORMACIÓN DEL PRECIO
         * ============================================================
         *
         * ProductResponse no necesariamente contiene el precio.
         * Por eso enriquecemos el objeto con la información del
         * listing.
         */

        copyIfPresent(
                listingMap,
                productMap,
                "price");

        copyIfPresent(
                listingMap,
                productMap,
                "currency");

        copyIfPresent(
                listingMap,
                productMap,
                "storeId");

        copyIfPresent(
                listingMap,
                productMap,
                "storeName");

        copyIfPresent(
                listingMap,
                productMap,
                "productUrl");

        copyIfPresent(
                listingMap,
                productMap,
                "affiliateUrl");

        copyIfPresent(
                listingMap,
                productMap,
                "stock");

        copyIfPresent(
                listingMap,
                productMap,
                "available");

        /*
         * El Builder utiliza quantity.
         *
         * Cada producto que llega desde el chatbot empieza con
         * cantidad 1.
         */
        productMap.put(
                "quantity",
                1);

        return productMap;
    }

    /*
     * ================================================================
     * COPIAR CAMPO SI EXISTE
     * ================================================================
     */

    private void copyIfPresent(
            Map<String, Object> source,
            Map<String, Object> target,
            String key) {

        if (source.containsKey(key)
                && source.get(key) != null) {

            target.put(
                    key,
                    source.get(key));
        }
    }

    /*
     * ================================================================
     * CONFIGURACIÓN COMÚN DE OPENAI
     * ================================================================
     */

    private ResponseCreateParams.Builder createResponseBuilder() {

        return ResponseCreateParams.builder()
                .model(MODEL)
                .instructions(
                        ArmaTuPcAgent.INSTRUCTIONS)
                .addTool(
                        searchProductsToolDefinition.build())
                .addTool(
                        getProductPricesToolDefinition.build())
                .addTool(
                        checkCompatibilityToolDefinition.build());
    }

    /*
     * ================================================================
     * ARGUMENTOS DE CHECK COMPATIBILITY
     * ================================================================
     *
     * Debe coincidir con la estructura que ya utiliza
     * AiToolExecutor.
     */
    private record CheckCompatibilityArguments(
            Long cpuProductId,
            Long motherboardProductId,
            Long coolerProductId,
            List<Long> memoryProductIds,
            List<Long> storageProductIds,
            List<Long> gpuProductIds,
            Long caseProductId,
            Long psuProductId) {
    }
}