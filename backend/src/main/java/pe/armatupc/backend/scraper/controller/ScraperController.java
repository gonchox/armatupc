package pe.armatupc.backend.scraper.controller;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.scraper.service.ScraperService;
import pe.armatupc.backend.store.entity.Store;
import pe.armatupc.backend.store.repository.StoreRepository;
import pe.armatupc.backend.scraper.dto.ScrapedProductData;
import pe.armatupc.backend.scraper.provider.CatalogScraperProvider;
import pe.armatupc.backend.scraper.buildcores.service.BuildCoresImporter;
import pe.armatupc.backend.scraper.buildcores.model.BuildCoresCategory;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/scraper")
@RequiredArgsConstructor
public class ScraperController {

    private final ScraperService scraperService;

    private final StoreRepository storeRepository;

    private final List<CatalogScraperProvider> catalogScrapers;

    private final BuildCoresImporter buildCoresImporter;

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

    // =========================================================
    // CATALOG - TEMPORAL PARA PRUEBAS
    // =========================================================

    @GetMapping("/catalog/{storeSlug}")
    public ResponseEntity<List<ScrapedProductData>> scrapeCatalog(
            @PathVariable String storeSlug) {

        Store store = storeRepository.findBySlug(storeSlug)
                .orElseThrow(() -> new RuntimeException(
                        "Store no encontrada: "
                                + storeSlug));

        CatalogScraperProvider scraper = catalogScrapers.stream()
                .filter(provider -> provider.supports(store))
                .findFirst()
                .orElseThrow(() -> new RuntimeException(
                        "No existe CatalogScraper para: "
                                + storeSlug));

        List<ScrapedProductData> products = scraper.scrapeCatalog(store);

        return ResponseEntity.ok(products);
    }

    @PostMapping("/buildcores/import/motherboard")
    public ResponseEntity<Integer> importMotherboards() {

        int imported = buildCoresImporter.importMotherboards();

        return ResponseEntity.ok(imported);
    }

    @PostMapping("/buildcores/motherboards/import")
    public ResponseEntity<?> importBuildCoresMotherboards() {

        int processed = buildCoresImporter.importMotherboards();

        return ResponseEntity.ok(
                Map.of(
                        "source", "BuildCores OpenDB",
                        "category", "Motherboard",
                        "processed", processed));
    }

    @PostMapping("/buildcores/import/{category}")
    public ResponseEntity<Integer> importBuildCoresCategory(
            @PathVariable String category) {

        BuildCoresCategory buildCoresCategory;

        try {

            buildCoresCategory = BuildCoresCategory.valueOf(
                    category.toUpperCase());

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().build();
        }

        int imported = buildCoresImporter.importCategory(
                buildCoresCategory);

        return ResponseEntity.ok(imported);
    }
}