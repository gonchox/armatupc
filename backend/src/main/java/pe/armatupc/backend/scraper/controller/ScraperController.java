package pe.armatupc.backend.scraper.controller;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.scraper.service.ScraperService;

@RestController
@RequestMapping("/api/v1/scraper")
@RequiredArgsConstructor
public class ScraperController {

    private final ScraperService scraperService;

    @PostMapping("/listing/{listingId}")
    public ResponseEntity<ScrapedListingData> scrape(
            @PathVariable Long listingId) {

        ScrapedListingData data = scraperService.scrapeListing(listingId);

        return ResponseEntity.ok(data);
    }

    @PostMapping("/all")
    public ResponseEntity<Void> scrapeAll() {

        scraperService.scrapeAll();

        return ResponseEntity.ok().build();
    }
}