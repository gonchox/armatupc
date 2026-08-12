package pe.armatupc.backend.catalog.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.dto.ProductComparisonResponseDTO;
import pe.armatupc.backend.catalog.dto.ProductPriceComparisonDTO;
import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.catalog.repository.ProductRepository;
import pe.armatupc.backend.catalog.service.ProductComparisonService;
import pe.armatupc.backend.common.enums.ScrapeResult;
import pe.armatupc.backend.store.entity.Listing;
import pe.armatupc.backend.store.repository.ListingRepository;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductComparisonServiceImpl implements ProductComparisonService {

    private final ProductRepository productRepository;
    private final ListingRepository listingRepository;

    @Override
    public ProductComparisonResponseDTO compareBySlug(String slug) {

        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException(
                        "Producto no encontrado: " + slug));

        List<Listing> listings = listingRepository.findByProductIdAndActiveTrue(
                product.getId());

        // =========================================================
        // Listings válidos para comparación
        // =========================================================

        List<Listing> availableListings = listings.stream()
                .filter(listing -> listing.getScrapeResult() == ScrapeResult.SUCCESS
                        && Boolean.TRUE.equals(listing.getAvailable())
                        && listing.getPrice() != null)
                .toList();

        // =========================================================
        // Mejor precio
        // =========================================================

        BigDecimal bestPrice = availableListings.stream()
                .map(Listing::getPrice)
                .min(Comparator.naturalOrder())
                .orElse(null);

        // =========================================================
        // Comparación
        // =========================================================

        List<ProductPriceComparisonDTO> comparison = listings.stream()
                .map(listing -> {

                    boolean isBestPrice = bestPrice != null
                            && listing.getScrapeResult() == ScrapeResult.SUCCESS
                            && Boolean.TRUE.equals(listing.getAvailable())
                            && listing.getPrice() != null
                            && listing.getPrice()
                                    .compareTo(bestPrice) == 0;

                    return ProductPriceComparisonDTO.builder()
                            .listingId(listing.getId())

                            .storeName(
                                    listing.getStore().getName())

                            .storeSlug(
                                    listing.getStore().getSlug())

                            .storeLogo(
                                    listing.getStore().getLogoUrl())

                            .productUrl(
                                    listing.getProductUrl())

                            .price(
                                    listing.getPrice())

                            .currency(
                                    listing.getCurrency() != null
                                            ? listing.getCurrency().name()
                                            : null)

                            .stock(
                                    listing.getStock())

                            .available(
                                    listing.getAvailable())

                            .bestPrice(
                                    isBestPrice)

                            .build();
                })
                .sorted(
                        Comparator.comparing(
                                ProductPriceComparisonDTO::getPrice,
                                Comparator.nullsLast(
                                        Comparator.naturalOrder())))
                .toList();

        // =========================================================
        // Currency
        // =========================================================

        String currency = availableListings.stream()
                .map(Listing::getCurrency)
                .filter(c -> c != null)
                .findFirst()
                .map(Enum::name)
                .orElse(null);

        // =========================================================
        // Response
        // =========================================================

        return ProductComparisonResponseDTO.builder()
                .productId(product.getId())
                .name(product.getName())
                .slug(product.getSlug())
                .imageUrl(product.getImageUrl())
                .bestPrice(bestPrice)
                .currency(currency)
                .listings(comparison)
                .build();
    }
}