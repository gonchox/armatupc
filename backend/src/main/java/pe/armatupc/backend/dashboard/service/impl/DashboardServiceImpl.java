package pe.armatupc.backend.dashboard.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.repository.BrandRepository;
import pe.armatupc.backend.catalog.repository.CategoryRepository;
import pe.armatupc.backend.catalog.repository.ProductRepository;
import pe.armatupc.backend.dashboard.repository.DashboardRepository;
import pe.armatupc.backend.dashboard.dto.response.DashboardStatisticsResponse;
import pe.armatupc.backend.dashboard.service.DashboardService;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.repository.PriceHistoryRepository;
import pe.armatupc.backend.store.repository.StoreRepository;
import pe.armatupc.backend.dashboard.dto.response.LatestProductResponse;
import pe.armatupc.backend.dashboard.dto.response.BestDealResponse;
import pe.armatupc.backend.dashboard.dto.response.RecentPriceDropResponse;
import pe.armatupc.backend.dashboard.mapper.DashboardMapper;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final ProductRepository productRepository;

    private final BrandRepository brandRepository;

    private final CategoryRepository categoryRepository;

    private final StoreRepository storeRepository;

    private final ListingRepository listingRepository;

    private final DashboardRepository dashboardRepository;

    private final PriceHistoryRepository priceHistoryRepository;

    private final DashboardMapper dashboardMapper;

    @Override
    public DashboardStatisticsResponse getStatistics() {

        return DashboardStatisticsResponse.builder()

                .products(productRepository.count())

                .brands(brandRepository.count())

                .categories(categoryRepository.count())

                .stores(storeRepository.count())

                .listings(listingRepository.count())

                .priceHistory(priceHistoryRepository.count())

                .build();

    }

    @Override
    public List<LatestProductResponse> getLatestProducts() {

        return dashboardMapper.toLatestProducts(
                productRepository.findTop10ByActiveTrueOrderByCreatedAtDesc());

    }

    @Override
    public List<BestDealResponse> getBestDeals() {

        return dashboardMapper.toBestDeals(
                listingRepository.findBestDeals());

    }

    @Override
    @Transactional(readOnly = true)
    public List<RecentPriceDropResponse> getRecentPriceDrops() {

        return dashboardRepository.findRecentPriceDrops();

    }

}