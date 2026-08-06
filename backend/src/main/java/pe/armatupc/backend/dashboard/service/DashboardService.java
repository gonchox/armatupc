package pe.armatupc.backend.dashboard.service;

import pe.armatupc.backend.dashboard.dto.response.DashboardStatisticsResponse;

public interface DashboardService {

    DashboardStatisticsResponse getStatistics();

}