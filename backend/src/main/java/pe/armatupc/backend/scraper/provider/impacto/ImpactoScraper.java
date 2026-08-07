package pe.armatupc.backend.scraper.provider.impacto;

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
public class ImpactoScraper extends AbstractPlaywrightScraper {

    public ImpactoScraper(PlaywrightFactory playwrightFactory) {
        super(playwrightFactory);
    }

    @Override
    public boolean supports(Store store) {

        return "impacto".equalsIgnoreCase(store.getSlug());

    }

    @Override
    protected BigDecimal extractPrice(Page page) {

        String rawPrice = ScraperUtils.getRequiredLocator(

                page,

                Selectors.Impacto.PRICE,

                "Price")

                .textContent();

        System.out.println("--------------------------------");

        System.out.println(rawPrice);

        System.out.println("--------------------------------");

        return ScraperUtils.parsePrice(rawPrice);

    }

    @Override
    protected Integer extractStock(Page page) {

        Locator container = ScraperUtils.getRequiredLocator(

                page,

                Selectors.Impacto.STOCK_CONTAINER,

                "Stock Container");

        Locator spans = container.locator("span");

        if (spans.count() < 2) {
            return 0;
        }

        return ScraperUtils.parseStock(

                spans.nth(1)

                        .textContent());

    }

}