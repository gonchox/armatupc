package pe.armatupc.backend.scraper.service;

import pe.armatupc.backend.scraper.dto.ScrapedListingData;

public interface ScraperService {

    ScrapedListingData scrapeListing(Long listingId);

    void scrapeAll();

}