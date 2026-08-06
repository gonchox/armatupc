package pe.armatupc.backend.scraper.provider.memorykings;

import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.LoadState;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;
import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.scraper.provider.ScraperProvider;
import pe.armatupc.backend.store.entity.Store;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class MemoryKingsScraper implements ScraperProvider {

    private final PlaywrightFactory playwrightFactory;

    private static final String PRICE_SELECTOR = "div.price.pt-1";

    private static final String STOCK_SELECTOR = "div.body-text:has-text('Stock:') strong";

    @Override
    public boolean supports(Store store) {

        return "memory-kings".equalsIgnoreCase(store.getSlug());

    }

    @Override
    public ScrapedListingData scrape(String productUrl) {

        BrowserContext context = playwrightFactory
                .newBrowser()
                .newContext();

        Page page = context.newPage();

        try {

            page.setDefaultTimeout(30000);

            page.navigate(productUrl);

            page.waitForLoadState(LoadState.NETWORKIDLE);

            BigDecimal price = extractPrice(page);

            Integer stock = extractStock(page);

            Boolean available = extractAvailability(stock);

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

            ex.printStackTrace();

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

    // =====================================================
    // Private Methods
    // =====================================================

    private BigDecimal extractPrice(Page page) {

        Locator priceLocator = page.locator(PRICE_SELECTOR);

        if (priceLocator.count() == 0) {
            throw new RuntimeException("Price element not found.");
        }

        String priceText = priceLocator.textContent();

        String penPrice = priceText
                .replaceAll(".*S/\\.?\\s*", "")
                .replace(",", "")
                .trim();

        return new BigDecimal(penPrice);

    }

    private Integer extractStock(Page page) {

        Locator stockLocator = page.locator(STOCK_SELECTOR);

        if (stockLocator.count() == 0) {
            return 0;
        }

        return Integer.parseInt(
                stockLocator.textContent().trim());

    }

    private Boolean extractAvailability(Integer stock) {

        return stock > 0;

    }

}