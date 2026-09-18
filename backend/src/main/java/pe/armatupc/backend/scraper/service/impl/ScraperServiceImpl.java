package pe.armatupc.backend.scraper.service.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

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

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class ScraperServiceImpl implements ScraperService {

    private final ListingRepository listingRepository;

    private final ListingService listingService;

    private final List<ScraperProvider> providers;

    @Override
    public ScrapedListingData scrapeListing(Long listingId) {

        try {

            log.info("");
            log.info("=================================================");
            log.info("Starting scraping for Listing {}", listingId);
            log.info("=================================================");

            Listing listing = listingRepository.findById(listingId)
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Listing",
                            listingId));

            log.info("Product : {}", listing.getProduct().getName());
            log.info("Store   : {}", listing.getStore().getName());
            log.info("URL     : {}", listing.getProductUrl());

            ScraperProvider provider = providers.stream()
                    .filter(p -> p.supports(listing.getStore()))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException(
                            "No scraper found for store: "
                                    + listing.getStore().getName()));

            log.info("Provider: {}", provider.getClass().getSimpleName());

            ScrapedListingData data = provider.scrape(
                    listing.getProductUrl());

            log.info("");
            log.info("===== SCRAPED DATA =====");
            log.info("Price     : {}", data.price());
            log.info("Currency  : {}", data.currency());
            log.info("Stock     : {}", data.stock());
            log.info("Available : {}", data.available());
            log.info("Result    : {}", data.result());
            log.info("========================");

            listingService.updateFromScraper(
                    listingId,
                    data);

            log.info("Listing updated successfully.");
            log.info("Finished scraping Listing {}", listingId);
            log.info("=================================================");

            return data;

        } catch (Exception ex) {

            log.error("");
            log.error("=================================================");
            log.error("Error scraping Listing {}", listingId);
            log.error("Message: {}", ex.getMessage(), ex);
            log.error("=================================================");

            throw ex;
        }
    }

    @Override
    public void scrapeAll() {

        List<Listing> listings = listingRepository.findAll();

        log.info("");
        log.info("########################################################");
        log.info("Starting scheduled scraping.");
        log.info("Listings to process: {}", listings.size());
        log.info("########################################################");

        long start = System.currentTimeMillis();

        listings.forEach(listing -> scrapeListing(listing.getId()));

        long elapsed = System.currentTimeMillis() - start;

        log.info("########################################################");
        log.info("Scheduled scraping finished.");
        log.info("Processed {} listings.", listings.size());
        log.info("Execution time: {} ms", elapsed);
        log.info("########################################################");
    }
}