package pe.armatupc.backend.scraper.provider.grupocomputershop;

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
public class GrupoComputerShopScraper extends AbstractPlaywrightScraper {

        public GrupoComputerShopScraper(PlaywrightFactory playwrightFactory) {
                super(playwrightFactory);
        }

        @Override
        public boolean supports(Store store) {

                return "grupo-computer-shop".equalsIgnoreCase(store.getSlug());

        }

        @Override
        protected BigDecimal extractPrice(Page page) {

                String rawPrice = ScraperUtils.getRequiredLocator(
                                page,
                                Selectors.GrupoComputerShop.PRICE,
                                "Price").textContent();

                System.out.println("---------------- PRICE ----------------");
                System.out.println(rawPrice);
                System.out.println("---------------------------------------");

                // Buscar "S/"
                int solesIndex = rawPrice.indexOf("S/");

                if (solesIndex == -1) {
                        throw new RuntimeException(
                                        "No se encontró el precio en soles: " + rawPrice);
                }

                // Tomar todo lo que viene después de S/
                String solesPrice = rawPrice.substring(solesIndex + 2);

                // Quedarnos solamente con lo que está antes de ")"
                int closingParenthesis = solesPrice.indexOf(")");

                if (closingParenthesis != -1) {
                        solesPrice = solesPrice.substring(0, closingParenthesis);
                }

                System.out.println("------------- SOLES PRICE -------------");
                System.out.println(solesPrice);
                System.out.println("---------------------------------------");

                /*
                 * Eliminamos espacios normales, NBSP y cualquier otro
                 * carácter que no sea número, punto o coma.
                 */
                solesPrice = solesPrice
                                .replaceAll("[^0-9.,]", "")
                                .trim();

                System.out.println("---------- CLEAN PRICE -----------------");
                System.out.println(solesPrice);
                System.out.println("---------------------------------------");

                /*
                 * Formato peruano:
                 *
                 * 433,21 -> 433.21
                 * 3.053,60 -> 3053.60
                 * 1.299,90 -> 1299.90
                 */
                solesPrice = solesPrice
                                .replace(".", "")
                                .replace(",", ".");

                System.out.println("---------- NORMALIZED PRICE -----------");
                System.out.println(solesPrice);
                System.out.println("---------------------------------------");

                return new BigDecimal(solesPrice);
        }

        @Override
        protected Integer extractStock(Page page) {

                Locator stockLocator = page.locator(
                                Selectors.GrupoComputerShop.STOCK).first();

                String rawStock = stockLocator.getAttribute("data-stock");

                System.out.println("---------------- STOCK ----------------");
                System.out.println("data-stock: " + rawStock);
                System.out.println("text      : " + stockLocator.textContent());
                System.out.println("---------------------------------------");

                if (rawStock == null || rawStock.isBlank()) {
                        throw new RuntimeException(
                                        "No se pudo obtener el stock");
                }

                return Integer.parseInt(rawStock.trim());
        }
}