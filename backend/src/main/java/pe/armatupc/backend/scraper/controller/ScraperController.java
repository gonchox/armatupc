package pe.armatupc.backend.scraper.controller;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.scraper.provider.memorykings.MemoryKingsScraper;
import pe.armatupc.backend.scraper.service.ScraperService;

@RestController
@RequestMapping("/api/v1/scraper")
@RequiredArgsConstructor
public class ScraperController {

    private final ScraperService scraperService;

    @GetMapping("/test/{listingId}")
    public ResponseEntity<Void> scrape(

            @PathVariable Long listingId) {

        scraperService.scrapeListing(listingId);

        return ResponseEntity.ok().build();

    }

}