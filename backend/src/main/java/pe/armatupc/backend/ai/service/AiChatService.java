package pe.armatupc.backend.ai.service;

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

import java.util.ArrayList;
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
     * Ejemplo:
     *
     * "abc123" -> "resp_123"
     * "xyz456" -> "resp_456"
     *
     * ConcurrentHashMap permite acceso seguro si llegan requests
     * simultáneos.
     *
     * NOTA:
     * Esta memoria vive mientras la aplicación esté ejecutándose.
     * Más adelante podemos moverla a Redis o PostgreSQL.
     */

    private final Map<String, String> conversationResponses = new ConcurrentHashMap<>();

    private final OpenAIClient openAIClient;

    private final SearchProductsToolDefinition searchProductsToolDefinition;

    private final GetProductPricesToolDefinition getProductPricesToolDefinition;

    private final CheckCompatibilityToolDefinition checkCompatibilityToolDefinition;

    private final AiToolExecutor aiToolExecutor;

    public AiChatResponse chat(
            String conversationId,
            String message) {

        long totalStart = System.currentTimeMillis();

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
         *
         * Si existe previousResponseId:
         *
         * previous_response_id
         * +
         * nuevo mensaje
         *
         * Si no existe:
         *
         * nuevo mensaje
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
            System.out.println("                    TOOL ROUND " + totalRounds);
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
                    .previousResponseId(response.id())
                    .input(
                            ResponseCreateParams.Input.ofResponse(
                                    toolOutputs));

            System.out.println();
            System.out.println(
                    ">>> ENVIANDO RESULTADOS DE TOOLS A OPENAI...");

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
         *
         * IMPORTANTE:
         *
         * Guardamos el ID FINAL.
         *
         * No guardamos el Response ID inicial porque puede haber
         * múltiples rounds de tools.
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
         * RESUMEN DE TIEMPOS
         * ============================================================
         */

        long totalTime = System.currentTimeMillis()
                - totalStart;

        System.out.println();
        System.out.println("============================================================");
        System.out.println("                    RESUMEN AI");
        System.out.println("============================================================");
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

        System.out.println("============================================================");
        System.out.println();

        /*
         * ============================================================
         * RESPUESTA
         * ============================================================
         */

        return new AiChatResponse(
                conversationId,
                output);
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
}