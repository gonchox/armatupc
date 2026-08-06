package pe.armatupc.backend.scraper.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.common.exception.ResourceNotFoundException;
import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.scraper.provider.ScraperProvider;
import pe.armatupc.backend.scraper.service.ScraperService;
import pe.armatupc.backend.store.entity.Listing;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.service.ListingService;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ScraperServiceImpl implements ScraperService {

    private final ListingRepository listingRepository;

    private final ListingService listingService;

    private final List<ScraperProvider> providers;

    @Override
    public void scrapeListing(Long listingId) {

        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new ResourceNotFoundException("Listing", listingId));

        ScraperProvider provider = providers.stream()

                .filter(p -> p.supports(listing.getStore()))

                .findFirst()

                .orElseThrow(() -> new RuntimeException(
                        "No scraper found for store: "
                                + listing.getStore().getName()));

        ScrapedListingData data = provider.scrape(listing.getProductUrl());

        listingService.updateFromScraper(
                listingId,
                data);

    }

    @Override
    public void scrapeAll() {

        listingRepository.findAll()

                .forEach(listing -> scrapeListing(listing.getId()));

    }

}