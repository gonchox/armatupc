package pe.armatupc.backend.scraper.service;

public interface ScraperService {

    void scrapeListing(Long listingId);

    void scrapeAll();

}