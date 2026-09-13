package pe.armatupc.backend.ai.dto;

import jakarta.validation.constraints.NotBlank;

public record AiChatRequest(

        @NotBlank(message = "El mensaje no puede estar vacío") String message

) {
}
