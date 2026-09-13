package pe.armatupc.backend.ai.service;

import com.openai.client.OpenAIClient;
import com.openai.models.responses.Response;
import com.openai.models.responses.ResponseCreateParams;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pe.armatupc.backend.ai.dto.AiChatResponse;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AiChatService {

    private final OpenAIClient openAIClient;

    public AiChatResponse chat(String message) {

        ResponseCreateParams params = ResponseCreateParams.builder()
                .model("gpt-5.6-luna")
                .input(message)
                .build();

        Response response = openAIClient.responses().create(params);

        String output = response.output().stream()
                .flatMap(item -> item.message().stream())
                .flatMap(messageItem -> messageItem.content().stream())
                .flatMap(content -> content.outputText().stream())
                .map(outputText -> outputText.text())
                .collect(Collectors.joining());

        return new AiChatResponse(output);
    }
}