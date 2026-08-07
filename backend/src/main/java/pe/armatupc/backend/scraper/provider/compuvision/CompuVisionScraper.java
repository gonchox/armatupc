package pe.armatupc.backend.scraper.provider.compuvision;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.constants.Selectors;
import pe.armatupc.backend.scraper.provider.AbstractPlaywrightScraper;
import pe.armatupc.backend.scraper.util.ScraperUtils;
import pe.armatupc.backend.store.entity.Store;

import java.math.BigDecimal;

@Component
public class CompuVisionScraper extends AbstractPlaywrightScraper {

    public CompuVisionScraper(PlaywrightFactory playwrightFactory) {
        super(playwrightFactory);
    }

    @Override
    public boolean supports(Store store) {

        return "compuvision".equalsIgnoreCase(store.getSlug());

    }

    @Override
    protected BigDecimal extractPrice(Page page) {

        Locator priceBox = ScraperUtils.getRequiredLocator(

                page,

                Selectors.CompuVision.PRICE_BOX,

                "Price Box");

        Locator prices = priceBox.locator("span.price");

        if (prices.count() < 2) {
            throw new RuntimeException("Main price not found.");
        }

        String rawPrice = prices.nth(1).textContent();

        System.out.println("---------------- PRICE ----------------");
        System.out.println(rawPrice);
        System.out.println("---------------------------------------");

        return ScraperUtils.parsePrice(rawPrice);

    }

    @Override
    protected Integer extractStock(Page page) {

        Locator stock = page

                .locator("strong:has-text('Stock')")

                .first();

        String rawStock = stock.textContent();

        System.out.println("---------------- STOCK ----------------");
        System.out.println(rawStock);
        System.out.println("---------------------------------------");

        return ScraperUtils.parseStock(rawStock);

    }

}