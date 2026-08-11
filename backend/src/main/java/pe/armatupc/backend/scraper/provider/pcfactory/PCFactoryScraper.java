package pe.armatupc.backend.scraper.provider.pcfactory;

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
public class PCFactoryScraper extends AbstractPlaywrightScraper {

    public PCFactoryScraper(PlaywrightFactory playwrightFactory) {
        super(playwrightFactory);
    }

    @Override
    public boolean supports(Store store) {

        return "pcfactory".equalsIgnoreCase(store.getSlug());

    }

    @Override
    protected BigDecimal extractPrice(Page page) {

        String rawPrice = ScraperUtils.getRequiredLocator(
                page,
                Selectors.PCFactory.PRICE,
                "Price").textContent();

        System.out.println("---------------- PRICE ----------------");
        System.out.println(rawPrice);
        System.out.println("---------------------------------------");

        /*
         * Ejemplo:
         *
         * S/ 369.90
         */

        String price = rawPrice
                .replaceAll("[^0-9.,]", "")
                .trim();

        System.out.println("---------- CLEAN PRICE -----------------");
        System.out.println(price);
        System.out.println("---------------------------------------");

        /*
         * PC Factory ya entrega el precio
         * con punto decimal:
         *
         * 369.90
         *
         * Pero dejamos la normalización preparada.
         */

        if (price.contains(",") && price.contains(".")) {

            price = price
                    .replace(".", "")
                    .replace(",", ".");

        } else if (price.contains(",")) {

            price = price.replace(",", ".");

        }

        System.out.println("---------- NORMALIZED PRICE -----------");
        System.out.println(price);
        System.out.println("---------------------------------------");

        return new BigDecimal(price);
    }

    @Override
    protected Integer extractStock(Page page) {

        Locator stockLocator = ScraperUtils.getRequiredLocator(
                page,
                Selectors.PCFactory.STOCK,
                "Stock");

        String rawStock = stockLocator.textContent();

        System.out.println("---------------- STOCK ----------------");
        System.out.println("text      : " + rawStock);
        System.out.println("---------------------------------------");

        /*
         * Ejemplo:
         *
         * +30 disponibles
         *
         * Extraemos solamente el número.
         */

        String stock = rawStock
                .replaceAll("[^0-9]", "")
                .trim();

        if (stock.isEmpty()) {
            throw new RuntimeException(
                    "No se pudo obtener el stock: " + rawStock);
        }

        return Integer.parseInt(stock);
    }
}