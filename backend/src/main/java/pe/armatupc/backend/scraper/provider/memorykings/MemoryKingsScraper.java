package pe.armatupc.backend.scraper.provider.memorykings;

import com.microsoft.playwright.Page;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.constants.Selectors;
import pe.armatupc.backend.scraper.provider.AbstractPlaywrightScraper;
import pe.armatupc.backend.scraper.util.ScraperUtils;
import pe.armatupc.backend.store.entity.Store;

import java.math.BigDecimal;

@Component
public class MemoryKingsScraper extends AbstractPlaywrightScraper {

    public MemoryKingsScraper(PlaywrightFactory playwrightFactory) {
        super(playwrightFactory);
    }

    @Override
    public boolean supports(Store store) {

        return "memory-kings".equalsIgnoreCase(store.getSlug());

    }

    @Override
    protected BigDecimal extractPrice(Page page) {

        String rawPrice = ScraperUtils.getRequiredLocator(

                page,

                Selectors.MemoryKings.PRICE,

                "Price")

                .textContent();

        System.out.println("--------------------------------");

        System.out.println(rawPrice);

        System.out.println("--------------------------------");

        return ScraperUtils.parsePrice(rawPrice);

    }

    @Override
    protected Integer extractStock(Page page) {

        return ScraperUtils.parseStock(

                ScraperUtils.getRequiredLocator(

                        page,

                        Selectors.MemoryKings.STOCK,

                        "Stock")

                        .textContent());

    }

    @Override
    protected boolean isProductNotFound(
            Page page,
            String originalUrl) {

        return page.url()
                .equalsIgnoreCase(
                        "https://www.memorykings.pe/");
    }

}