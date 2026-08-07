package pe.armatupc.backend.scraper.provider;

import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.LoadState;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;
import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.dto.ScrapedListingData;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Slf4j
@RequiredArgsConstructor
public abstract class AbstractPlaywrightScraper
        implements ScraperProvider {

    protected final PlaywrightFactory playwrightFactory;

    @Override
    public ScrapedListingData scrape(String productUrl) {

        BrowserContext context = playwrightFactory
                .newBrowser()
                .newContext();

        Page page = context.newPage();

        try {

            log.info("[{}] Opening URL: {}",
                    getScraperName(),
                    productUrl);

            page.setDefaultTimeout(30000);

            page.navigate(productUrl);

            page.waitForLoadState(LoadState.NETWORKIDLE);

            BigDecimal price = extractPrice(page);

            Integer stock = extractStock(page);

            Boolean available = stock > 0;

            Currency currency = getCurrency();

            log.info("[{}] Price      : {}",
                    getScraperName(),
                    price);

            log.info("[{}] Currency   : {}",
                    getScraperName(),
                    currency);

            log.info("[{}] Stock      : {}",
                    getScraperName(),
                    stock);

            log.info("[{}] Available  : {}",
                    getScraperName(),
                    available);

            return ScrapedListingData.builder()

                    .price(price)

                    .currency(currency)

                    .stock(stock)

                    .available(available)

                    .result(ScrapeResult.SUCCESS)

                    .scrapedAt(LocalDateTime.now())

                    .message("Product scraped successfully.")

                    .build();

        } catch (Exception ex) {

            log.error("[{}] Error scraping URL: {}",
                    getScraperName(),
                    productUrl,
                    ex);

            return ScrapedListingData.builder()

                    .result(ScrapeResult.ERROR)

                    .currency(getCurrency())

                    .scrapedAt(LocalDateTime.now())

                    .message(ex.getMessage())

                    .build();

        } finally {

            context.close();

        }

    }

    // =========================================================
    // Template Methods
    // =========================================================

    protected abstract BigDecimal extractPrice(Page page);

    protected abstract Integer extractStock(Page page);

    protected Currency getCurrency() {

        return Currency.PEN;

    }

    protected final String getScraperName() {

        return getClass().getSimpleName();

    }

}