package pe.armatupc.backend.scraper.provider.impacto;

import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.LoadState;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;
import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.scraper.provider.ScraperProvider;
import pe.armatupc.backend.store.entity.Store;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class ImpactoScraper implements ScraperProvider {

    private static final String PRICE_SELECTOR = "span.text-gray-900.font-bold.text-4xl.tracking-tight";

    private static final String STOCK_CONTAINER_SELECTOR = "div.flex.items-center.gap-1\\.5.flex-wrap";

    private final PlaywrightFactory playwrightFactory;

    @Override
    public boolean supports(Store store) {

        return "impacto".equalsIgnoreCase(store.getSlug());

    }

    @Override
    public ScrapedListingData scrape(String productUrl) {

        BrowserContext context = playwrightFactory
                .newBrowser()
                .newContext();

        Page page = context.newPage();

        try {

            log.info("Opening Impacto URL: {}", productUrl);

            page.setDefaultTimeout(30000);

            page.navigate(productUrl);

            page.waitForLoadState(LoadState.NETWORKIDLE);

            BigDecimal price = extractPrice(page);

            Integer stock = extractStock(page);

            Boolean available = stock > 0;

            log.info("========== IMPACTO SCRAPER ==========");
            log.info("Price      : {}", price);
            log.info("Currency   : {}", Currency.PEN);
            log.info("Stock      : {}", stock);
            log.info("Available  : {}", available);
            log.info("=====================================");

            return ScrapedListingData.builder()

                    .price(price)

                    .currency(Currency.PEN)

                    .stock(stock)

                    .available(available)

                    .result(ScrapeResult.SUCCESS)

                    .scrapedAt(LocalDateTime.now())

                    .message("Product scraped successfully.")

                    .build();

        } catch (Exception ex) {

            log.error("Error scraping Impacto URL: {}", productUrl, ex);

            return ScrapedListingData.builder()

                    .result(ScrapeResult.ERROR)

                    .currency(Currency.PEN)

                    .scrapedAt(LocalDateTime.now())

                    .message(ex.getMessage())

                    .build();

        } finally {

            context.close();

        }

    }

    // =========================================================
    // Private Methods
    // =========================================================

    private BigDecimal extractPrice(Page page) {

        Locator priceLocator = page.locator(PRICE_SELECTOR);

        if (priceLocator.count() == 0) {
            throw new RuntimeException("Price element not found.");
        }

        String priceText = priceLocator.textContent();

        log.info("Raw price text: {}", priceText);

        priceText = priceText

                .replace("S/.", "")

                .replace("S/", "")

                .replace(",", "")

                .trim();

        BigDecimal price = new BigDecimal(priceText);

        log.info("Parsed price: {}", price);

        return price;

    }

    private Integer extractStock(Page page) {

        Locator stockContainer = page.locator(STOCK_CONTAINER_SELECTOR);

        if (stockContainer.count() == 0) {

            log.warn("Stock container not found.");

            return 0;

        }

        Locator spans = stockContainer.locator("span");

        if (spans.count() < 2) {

            log.warn("Stock value not found.");

            return 0;

        }

        String stockText = spans

                .nth(1)

                .textContent()

                .trim();

        log.info("Raw stock text: {}", stockText);

        if (stockText.toLowerCase().contains("sin")) {

            log.info("Product without stock.");

            return 0;

        }

        stockText = stockText

                .replace("+", "")

                .trim();

        Integer stock = Integer.parseInt(stockText);

        log.info("Parsed stock: {}", stock);

        return stock;

    }

}