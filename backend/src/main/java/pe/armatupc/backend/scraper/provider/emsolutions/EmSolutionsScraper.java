package pe.armatupc.backend.scraper.provider.emsolutions;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.constants.Selectors;
import pe.armatupc.backend.scraper.provider.AbstractPlaywrightScraper;
import pe.armatupc.backend.store.entity.Store;

import java.math.BigDecimal;

@Component
public class EmSolutionsScraper extends AbstractPlaywrightScraper {

    public EmSolutionsScraper(PlaywrightFactory playwrightFactory) {
        super(playwrightFactory);
    }

    @Override
    public boolean supports(Store store) {
        return "emsolutions".equalsIgnoreCase(store.getSlug());
    }

    @Override
    protected BigDecimal extractPrice(Page page) {

        Locator priceLocator = page
                .locator(Selectors.EmSolutions.PRICE)
                .first();

        if (priceLocator.count() == 0) {
            throw new RuntimeException(
                    "No se encontró el precio en EM Solutions");
        }

        String rawPrice = priceLocator.textContent();

        System.out.println("---------------- PRICE ----------------");
        System.out.println(rawPrice);
        System.out.println("---------------------------------------");

        if (rawPrice == null || rawPrice.isBlank()) {
            throw new RuntimeException(
                    "Precio vacío en EM Solutions");
        }

        /*
         * Ejemplo:
         *
         * S/85.00
         *
         * Dejamos solamente el valor numérico.
         */
        String cleanPrice = rawPrice
                .replace("S/", "")
                .replace("\u00A0", " ")
                .trim();

        System.out.println("---------- CLEAN PRICE -----------------");
        System.out.println(cleanPrice);
        System.out.println("----------------------------------------");

        /*
         * EM Solutions utiliza punto decimal:
         *
         * 85.00
         */
        cleanPrice = cleanPrice
                .replace(",", ".")
                .trim();

        System.out.println("---------- NORMALIZED PRICE ------------");
        System.out.println(cleanPrice);
        System.out.println("----------------------------------------");

        try {
            return new BigDecimal(cleanPrice);

        } catch (NumberFormatException e) {

            throw new RuntimeException(
                    "Precio inválido en EM Solutions: " + cleanPrice,
                    e);
        }
    }

    @Override
    protected Integer extractStock(Page page) {

        /*
         * Primero verificamos si existe un indicador
         * explícito de producto agotado.
         */
        Locator outOfStock = page
                .locator(Selectors.EmSolutions.OUT_OF_STOCK)
                .first();

        if (outOfStock.count() > 0 && outOfStock.isVisible()) {

            System.out.println("---------------- STOCK ----------------");
            System.out.println("Producto agotado");
            System.out.println("---------------------------------------");

            return 0;
        }

        /*
         * Si existe el botón "Añadir al carrito",
         * consideramos que el producto está disponible.
         */
        Locator addToCart = page
                .locator(Selectors.EmSolutions.ADD_TO_CART)
                .first();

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