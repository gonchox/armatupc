package pe.armatupc.backend.store.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.catalog.repository.ProductRepository;
import pe.armatupc.backend.store.dto.PriceHistoryDTO;
import pe.armatupc.backend.store.entity.Listing;
import pe.armatupc.backend.store.entity.PriceHistory;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.repository.PriceHistoryRepository;
import pe.armatupc.backend.store.service.PriceHistoryService;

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
    public List<PriceHistoryDTO> getHistoryByProductSlug(String slug) {

        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + slug));

        List<Listing> listings = listingRepository.findByProductIdAndActiveTrue(product.getId());

        List<PriceHistoryDTO> result = new ArrayList<>();

        for (Listing listing : listings) {

            List<PriceHistory> history = priceHistoryRepository
                    .findByListingIdOrderByScrapedAtAsc(listing.getId());

            for (PriceHistory priceHistory : history) {

                result.add(
                        PriceHistoryDTO.builder()
                                .listingId(listing.getId())
                                .storeName(listing.getStore().getName())
                                .price(priceHistory.getPrice())
                                .currency(
                                        priceHistory.getCurrency() != null
                                                ? priceHistory.getCurrency().name()
                                                : null)
                                .stock(priceHistory.getStock())
                                .available(priceHistory.getAvailable())
                                .scrapedAt(priceHistory.getScrapedAt())
                                .build());
            }
        }

        return result.stream()
                .sorted(
                        Comparator.comparing(
                                PriceHistoryDTO::getScrapedAt))
                .toList();
    }
}