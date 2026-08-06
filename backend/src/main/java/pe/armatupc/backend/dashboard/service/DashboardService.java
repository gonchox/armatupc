package pe.armatupc.backend.dashboard.service;

import pe.armatupc.backend.dashboard.dto.response.DashboardStatisticsResponse;

import pe.armatupc.backend.dashboard.dto.response.LatestProductResponse;
import pe.armatupc.backend.dashboard.dto.response.BestDealResponse;

import java.util.List;

public interface DashboardService {

    DashboardStatisticsResponse getStatistics();

    List<LatestProductResponse> getLatestProducts();

    List<BestDealResponse> getBestDeals();

}