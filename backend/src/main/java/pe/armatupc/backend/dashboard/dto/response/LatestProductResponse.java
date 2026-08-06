package pe.armatupc.backend.dashboard.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Latest product information.")
public class LatestProductResponse {

    private Long id;

    private String name;

    private String brandName;

    private String categoryName;

    private String imageUrl;

    private LocalDateTime createdAt;

}