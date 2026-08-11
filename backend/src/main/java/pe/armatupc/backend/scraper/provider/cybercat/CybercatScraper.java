package pe.armatupc.backend.scraper.provider.cybercat;

import com.microsoft.playwright.Page;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.constants.Selectors;
import pe.armatupc.backend.scraper.provider.AbstractPlaywrightScraper;
import pe.armatupc.backend.scraper.util.ScraperUtils;
import pe.armatupc.backend.store.entity.Store;

import java.math.BigDecimal;

@Component
public class CybercatScraper extends AbstractPlaywrightScraper {

    public CybercatScraper(PlaywrightFactory playwrightFactory) {
        super(playwrightFactory);
    }

    @Override
    public boolean supports(Store store) {

        return "cybercat".equalsIgnoreCase(store.getSlug());

    }

    @Override
    protected BigDecimal extractPrice(Page page) {

        String rawPrice = ScraperUtils.getRequiredLocator(

                page,

                Selectors.Cybercat.PRICE,

                "Price")

                .textContent();

        System.out.println("---------------- PRICE ----------------");
        System.out.println(rawPrice);
        System.out.println("---------------------------------------");

        return ScraperUtils.parsePrice(rawPrice);

    }

    @Override
    protected Integer extractStock(Page page) {

        String rawStock = ScraperUtils.getRequiredLocator(

                page,

                Selectors.Cybercat.STOCK,

                "Stock")

                .textContent();

        System.out.println("---------------- STOCK ----------------");
        System.out.println(rawStock);
        System.out.println("---------------------------------------");

        return ScraperUtils.parseStock(rawStock);

    }

}