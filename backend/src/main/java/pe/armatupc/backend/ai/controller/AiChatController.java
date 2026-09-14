package pe.armatupc.backend.ai.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.ai.dto.AiChatRequest;
import pe.armatupc.backend.ai.dto.AiChatResponse;
import pe.armatupc.backend.ai.service.AiChatService;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiChatController {

    private final AiChatService aiChatService;

    @PostMapping("/chat")
    public ResponseEntity<AiChatResponse> chat(
            @Valid @RequestBody AiChatRequest request) {

        AiChatResponse response = aiChatService.chat(
                request.conversationId(),
                request.message());

        return ResponseEntity.ok(response);
    }
}