package pe.armatupc.backend.scraper.provider.cyccomputer;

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
public class CycComputerScraper extends AbstractPlaywrightScraper {

        public CycComputerScraper(PlaywrightFactory playwrightFactory) {
                super(playwrightFactory);
        }

        @Override
        public boolean supports(Store store) {

                return "cyccomputer".equalsIgnoreCase(
                                store.getSlug());

        }

        // =========================================================
        // PRODUCT NOT FOUND
        // =========================================================

        @Override
        protected boolean isProductNotFound(
                        Page page,
                        String originalUrl) {

                /*
                 * C&C Computer puede devolver HTTP 200 aunque
                 * el producto ya haya sido retirado.
                 *
                 * En ese caso la página muestra:
                 *
                 * "Este producto ya no está disponible."
                 */

                String content = page
                                .locator("body")
                                .innerText()
                                .toLowerCase();

                return content.contains(
                                "este producto ya no está disponible");

        }

        // =========================================================
        // PRICE
        // =========================================================

        @Override
        protected BigDecimal extractPrice(Page page) {

                String rawPrice = ScraperUtils.getRequiredLocator(

                                page,

                                Selectors.CycComputer.PRICE,

                                "Price")

                                .textContent();

                System.out.println(
                                "---------------- PRICE ----------------");

                System.out.println(rawPrice);

                System.out.println(
                                "---------------------------------------");

                /*
                 * Ejemplo recibido:
                 *
                 * $ 880,00 (S/ 3.053,60)
                 *
                 * Nos interesa solamente:
                 *
                 * 3.053,60
                 */

                int solesIndex = rawPrice.indexOf("S/");

                if (solesIndex < 0) {

                        throw new RuntimeException(
                                        "Soles price not found: " + rawPrice);

                }

                String solesPrice = rawPrice

                                .substring(solesIndex + 2)

                                .replace(")", "")

                                .replace("\u00A0", "")

                                .replaceAll("\\s+", "")

                                .trim();

                System.out.println(
                                "------------- SOLES PRICE -------------");

                System.out.println(solesPrice);

                System.out.println(
                                "---------------------------------------");

                /*
                 * Formato peruano:
                 *
                 * 3.053,60
                 *
                 * . = separador de miles
                 * , = separador decimal
                 *
                 * Resultado:
                 *
                 * 3053.60
                 */

                solesPrice = solesPrice

                                .replace(".", "")

                                .replace(",", ".");

                System.out.println(
                                "---------- NORMALIZED PRICE -----------");

                System.out.println(solesPrice);

                System.out.println(
                                "---------------------------------------");

                try {

                        return new BigDecimal(
                                        solesPrice);

                } catch (NumberFormatException ex) {

                        throw new RuntimeException(
                                        "Invalid CyC Computer price: "
                                                        + rawPrice,
                                        ex);

                }

        }

        // =========================================================
        // STOCK
        // =========================================================

        @Override
        protected Integer extractStock(Page page) {

                Locator stockLocator = ScraperUtils.getRequiredLocator(

                                page,

                                Selectors.CycComputer.STOCK,

                                "Stock");

                String rawStock = stockLocator.getAttribute(
                                "data-stock");

                System.out.println(
                                "---------------- STOCK ----------------");

                System.out.println(
                                "data-stock: " + rawStock);

                System.out.println(
                                "text      : "
                                                + stockLocator.textContent());

                System.out.println(
                                "---------------------------------------");

                return ScraperUtils.parseStock(
                                rawStock);

        }

}