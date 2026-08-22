package pe.armatupc.backend.scraper.scheduler;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.service.ScraperService;

@Component
@RequiredArgsConstructor
@Slf4j
public class ScraperScheduler {

    private final ScraperService scraperService;

    // @Scheduled(fixedRate = 30000)
    public void scrapeAllListings() {

        log.info("======================================");
        log.info("Starting scheduled scraping...");
        log.info("======================================");

        scraperService.scrapeAll();

        log.info("======================================");
        log.info("Scheduled scraping finished.");
        log.info("======================================");

    }

}