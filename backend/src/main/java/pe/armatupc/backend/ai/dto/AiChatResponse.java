package pe.armatupc.backend.ai.dto;

import java.util.Map;

public record AiChatResponse(

                String conversationId,

                String message,

                Map<String, Object> recommendedBuild

) {
}