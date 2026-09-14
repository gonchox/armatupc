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
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AiChatService {

    private static final String MODEL = "gpt-5.6-luna";

    private static final int MAX_TOOL_ROUNDS = 8;

    private final OpenAIClient openAIClient;

    private final SearchProductsToolDefinition searchProductsToolDefinition;

    private final GetProductPricesToolDefinition getProductPricesToolDefinition;

    private final CheckCompatibilityToolDefinition checkCompatibilityToolDefinition;

    private final AiToolExecutor aiToolExecutor;

    public AiChatResponse chat(String message) {

        /*
         * ============================================================
         * PRIMERA LLAMADA
         * ============================================================
         */

        List<ResponseInputItem> initialInput = List.of(
                ResponseInputItem.ofMessage(
                        ResponseInputItem.Message.builder()
                                .addInputTextContent(message)
                                .role(ResponseInputItem.Message.Role.USER)
                                .build()));

        ResponseCreateParams.Builder paramsBuilder = createResponseBuilder()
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

                String result = aiToolExecutor.execute(functionCall);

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

            paramsBuilder = createResponseBuilder()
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
     * CONFIGURACIÓN COMÚN DE OPENAI
     * ================================================================
     */

    private ResponseCreateParams.Builder createResponseBuilder() {

        return ResponseCreateParams.builder()
                .model(MODEL)
                .instructions(ArmaTuPcAgent.INSTRUCTIONS)
                .addTool(searchProductsToolDefinition.build())
                .addTool(getProductPricesToolDefinition.build())
                .addTool(checkCompatibilityToolDefinition.build());
    }
}