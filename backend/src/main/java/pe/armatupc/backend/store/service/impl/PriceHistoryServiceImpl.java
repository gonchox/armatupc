package pe.armatupc.backend.store.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.catalog.repository.ProductRepository;
import pe.armatupc.backend.store.dto.PriceHistoryDTO;
import pe.armatupc.backend.store.dto.PriceHistoryStatsDTO;
import pe.armatupc.backend.store.dto.ProductPriceHistoryResponseDTO;
import pe.armatupc.backend.store.dto.StorePriceHistoryDTO;
import pe.armatupc.backend.store.entity.Listing;
import pe.armatupc.backend.store.entity.PriceHistory;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.repository.PriceHistoryRepository;
import pe.armatupc.backend.store.service.PriceHistoryService;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PriceHistoryServiceImpl implements PriceHistoryService {

    private final ProductRepository productRepository;
    private final ListingRepository listingRepository;
    private final PriceHistoryRepository priceHistoryRepository;

    @Override
    public ProductPriceHistoryResponseDTO getHistoryByProductSlug(String slug) {

        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException(
                        "Producto no encontrado: " + slug));

        List<Listing> listings = listingRepository.findByProductIdAndActiveTrue(
                product.getId());

        List<StorePriceHistoryDTO> stores = new ArrayList<>();

        for (Listing listing : listings) {

            List<PriceHistory> history = priceHistoryRepository
                    .findByListingIdOrderByScrapedAtAsc(
                            listing.getId());

            if (history.isEmpty()) {
                continue;
            }

            List<PriceHistoryDTO> historyDTO = history.stream()
                    .map(priceHistory -> PriceHistoryDTO.builder()
                            .listingId(listing.getId())
                            .storeName(
                                    listing.getStore().getName())
                            .price(
                                    priceHistory.getPrice())
                            .currency(
                                    priceHistory.getCurrency() != null
                                            ? priceHistory
                                                    .getCurrency()
                                                    .name()
                                            : null)
                            .stock(
                                    priceHistory.getStock())
                            .available(
                                    priceHistory.getAvailable())
                            .scrapedAt(
                                    priceHistory.getScrapedAt())
                            .build())
                    .toList();

            PriceHistoryStatsDTO stats = calculateStats(history);

            stores.add(
                    StorePriceHistoryDTO.builder()
                            .listingId(listing.getId())
                            .storeName(
                                    listing.getStore().getName())
                            .storeSlug(
                                    listing.getStore().getSlug())
                            .history(historyDTO)
                            .stats(stats)
                            .build());
        }

        return ProductPriceHistoryResponseDTO.builder()
                .productId(product.getId())
                .productName(product.getName())
                .productSlug(product.getSlug())
                .stores(stores)
                .build();
    }

    // =========================================================
    // Statistics
    // =========================================================

    private PriceHistoryStatsDTO calculateStats(
            List<PriceHistory> history) {

        List<PriceHistory> validHistory = history.stream()
                .filter(h -> h.getPrice() != null)
                .sorted(
                        Comparator.comparing(
                                PriceHistory::getScrapedAt))
                .toList();

        if (validHistory.isEmpty()) {
            return PriceHistoryStatsDTO.builder().build();
        }

        BigDecimal currentPrice = validHistory.get(
                validHistory.size() - 1).getPrice();

        BigDecimal minimumPrice = validHistory.stream()
                .map(PriceHistory::getPrice)
                .min(Comparator.naturalOrder())
                .orElse(null);

        BigDecimal maximumPrice = validHistory.stream()
                .map(PriceHistory::getPrice)
                .max(Comparator.naturalOrder())
                .orElse(null);

        BigDecimal averagePrice = validHistory.stream()
                .map(PriceHistory::getPrice)
                .reduce(
                        BigDecimal.ZERO,
                        BigDecimal::add)
                .divide(
                        BigDecimal.valueOf(
                                validHistory.size()),
                        2,
                        RoundingMode.HALF_UP);

        BigDecimal firstPrice = validHistory.get(0).getPrice();

        BigDecimal variationPercent = null;

        if (firstPrice.compareTo(BigDecimal.ZERO) != 0) {

            variationPercent = currentPrice
                    .subtract(firstPrice)
                    .divide(
                            firstPrice,
                            4,
                            RoundingMode.HALF_UP)
                    .multiply(BigDecimal.valueOf(100))
                    .setScale(
                            2,
                            RoundingMode.HALF_UP);
        }

        String currency = validHistory.get(0)
                .getCurrency() != null
                        ? validHistory.get(0)
                                .getCurrency()
                                .name()
                        : null;

        return PriceHistoryStatsDTO.builder()
                .currentPrice(currentPrice)
                .minimumPrice(minimumPrice)
                .maximumPrice(maximumPrice)
                .averagePrice(averagePrice)
                .variationPercent(variationPercent)
                .currency(currency)
                .build();
    }
}