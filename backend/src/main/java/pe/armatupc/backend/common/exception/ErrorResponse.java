package pe.armatupc.backend.common.exception;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class ErrorResponse {

    private boolean success;

    private int status;

    private String error;

    private String message;

    private LocalDateTime timestamp;

}