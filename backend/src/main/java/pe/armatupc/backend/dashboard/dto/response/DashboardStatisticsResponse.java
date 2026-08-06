package pe.armatupc.backend.dashboard.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Dashboard statistics.")
public class DashboardStatisticsResponse {

    @Schema(example = "120")
    private Long products;

    @Schema(example = "12")
    private Long brands;

    @Schema(example = "18")
    private Long categories;

    @Schema(example = "5")
    private Long stores;

    @Schema(example = "520")
    private Long listings;

    @Schema(example = "18540")
    private Long priceHistory;

}