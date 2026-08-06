package pe.armatupc.backend.scraper.provider;

import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.store.entity.Store;

public interface ScraperProvider {

    /**
     * Indicates whether this provider supports the given store.
     */
    boolean supports(Store store);

    /**
     * Scrapes the product page.
     */
    ScrapedListingData scrape(String productUrl);

}