package pe.armatupc.backend.scraper.provider.maqtech;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.constants.Selectors;
import pe.armatupc.backend.scraper.provider.AbstractPlaywrightScraper;
import pe.armatupc.backend.store.entity.Store;

import java.math.BigDecimal;

@Component
public class MaqtechScraper extends AbstractPlaywrightScraper {

    public MaqtechScraper(PlaywrightFactory playwrightFactory) {
        super(playwrightFactory);
    }

    @Override
    public boolean supports(Store store) {
        return "maqtech".equalsIgnoreCase(store.getSlug());
    }

    @Override
    protected BigDecimal extractPrice(Page page) {

        Locator priceLocator = page.locator(Selectors.Maqtech.PRICE).first();

        if (priceLocator.count() == 0) {
            throw new RuntimeException("No se encontró el precio en Maqtech");
        }

        String rawPrice = priceLocator.textContent();

        System.out.println("---------------- PRICE ----------------");
        System.out.println(rawPrice);
        System.out.println("---------------------------------------");

        if (rawPrice == null || rawPrice.isBlank()) {
            throw new RuntimeException("Precio vacío en Maqtech");
        }

        /*
         * Ejemplo:
         *
         * (S/102.60)
         *
         * Extraemos únicamente los números.
         */
        String cleanPrice = rawPrice
                .replace("S/", "")
                .replace("(", "")
                .replace(")", "")
                .replace("\u00A0", " ")
                .trim();

        System.out.println("---------- CLEAN PRICE -----------------");
        System.out.println(cleanPrice);
        System.out.println("----------------------------------------");

        /*
         * Maqtech utiliza punto decimal:
         *
         * 102.60
         *
         * Por eso NO hacemos:
         *
         * replace(".", "")
         *
         * como en algunas tiendas peruanas.
         */

        cleanPrice = cleanPrice.replace(",", ".").trim();

        System.out.println("---------- NORMALIZED PRICE ------------");
        System.out.println(cleanPrice);
        System.out.println("----------------------------------------");

        try {
            return new BigDecimal(cleanPrice);
        } catch (NumberFormatException e) {
            throw new RuntimeException(
                    "Precio inválido en Maqtech: " + cleanPrice,
                    e);
        }
    }

    @Override
    protected Integer extractStock(Page page) {

        Locator outOfStock = page.locator(
                Selectors.Maqtech.OUT_OF_STOCK).first();

        if (outOfStock.count() > 0 && outOfStock.isVisible()) {

            System.out.println("---------------- STOCK ----------------");
            System.out.println("Producto agotado");
            System.out.println("---------------------------------------");

            return 0;
        }

        Locator addToCart = page.locator(
                Selectors.Maqtech.ADD_TO_CART).first();

        if (addToCart.count() > 0 && addToCart.isVisible()) {

            System.out.println("---------------- STOCK ----------------");
            System.out.println("Producto disponible");
            System.out.println("---------------------------------------");

            return 1;
        }

        System.out.println("---------------- STOCK ----------------");
        System.out.println("No se pudo determinar disponibilidad");
        System.out.println("---------------------------------------");

        return null;
    }
}