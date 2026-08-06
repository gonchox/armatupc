package pe.armatupc.backend.dashboard.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import pe.armatupc.backend.common.constants.ApiMessages;
import pe.armatupc.backend.common.constants.ApiRoutes;
import pe.armatupc.backend.common.dto.ApiResponse;
import pe.armatupc.backend.dashboard.dto.response.DashboardStatisticsResponse;
import pe.armatupc.backend.dashboard.dto.response.LatestProductResponse;
import pe.armatupc.backend.dashboard.dto.response.BestDealResponse;
import pe.armatupc.backend.dashboard.dto.response.RecentPriceDropResponse;
import pe.armatupc.backend.dashboard.service.DashboardService;

import java.util.List;

@Tag(name = "Dashboard", description = "Dashboard endpoints.")
@RestController
@RequestMapping(ApiRoutes.DASHBOARD)
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService service;

    @Operation(summary = "Get dashboard statistics", description = "Returns dashboard statistics.")
    @GetMapping("/statistics")
    public ResponseEntity<ApiResponse<DashboardStatisticsResponse>> getStatistics() {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.DASHBOARD_STATISTICS_FOUND,
                        service.getStatistics()));

    }

    @Operation(summary = "Get latest products", description = "Returns latest products.")
    @GetMapping("/latest-products")
    public ResponseEntity<ApiResponse<List<LatestProductResponse>>> getLatestProducts() {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.LATEST_PRODUCTS_FOUND,
                        service.getLatestProducts()));

    }

    @Operation(summary = "Get best deals", description = "Returns the cheapest available offer for each product.")
    @GetMapping("/best-deals")
    public ResponseEntity<ApiResponse<List<BestDealResponse>>> getBestDeals() {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.BEST_DEALS_FOUND,
                        service.getBestDeals()));

    }

    @Operation(summary = "Get recent price drops", description = "Returns the latest price reductions detected.")
    @GetMapping("/recent-price-drops")
    public ResponseEntity<ApiResponse<List<RecentPriceDropResponse>>> getRecentPriceDrops() {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.RECENT_PRICE_DROPS_FOUND,
                        service.getRecentPriceDrops()));

    }

}