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

                System.out.println(
                                "---------------- STOCK ----------------");

                /*
                 * C&C Computer no siempre muestra un stock numérico.
                 *
                 * Cuando el producto está agotado muestra:
                 *
                 * "SIN STOCK, Click aquí para poder cotizarlo"
                 *
                 * En ese caso no existe el elemento definido en
                 * Selectors.CycComputer.STOCK, por lo que NO debemos
                 * utilizar getRequiredLocator().
                 */

                String bodyText = page
                                .locator("body")
                                .innerText();

                if (bodyText != null &&
                                bodyText.toLowerCase().contains("sin stock")) {

                        System.out.println(
                                        "Producto SIN STOCK");

                        System.out.println(
                                        "Stock      : 0");

                        System.out.println(
                                        "---------------------------------------");

                        return 0;
                }

                /*
                 * =====================================================
                 * STOCK NUMÉRICO
                 * =====================================================
                 *
                 * Si C&C tiene un elemento con data-stock,
                 * intentamos obtenerlo.
                 */

                Locator stockLocator = page.locator(
                                Selectors.CycComputer.STOCK);

                if (stockLocator.count() > 0) {

                        String rawStock = stockLocator
                                        .first()
                                        .getAttribute("data-stock");

                        System.out.println(
                                        "data-stock: " + rawStock);

                        System.out.println(
                                        "text      : "
                                                        + stockLocator
                                                                        .first()
                                                                        .textContent());

                        if (rawStock != null &&
                                        !rawStock.trim().isEmpty()) {

                                Integer stock = ScraperUtils.parseStock(
                                                rawStock);

                                System.out.println(
                                                "Stock      : " + stock);

                                System.out.println(
                                                "---------------------------------------");

                                return stock;
                        }
                }

                /*
                 * =====================================================
                 * DISPONIBILIDAD SIN STOCK NUMÉRICO
                 * =====================================================
                 *
                 * Si no encontramos data-stock pero la página tiene
                 * una opción de agregar al carrito, asumimos que hay
                 * disponibilidad.
                 */

                String lowerBody = bodyText == null
                                ? ""
                                : bodyText.toLowerCase();

                if (lowerBody.contains("agregar al carrito") ||
                                lowerBody.contains("añadir al carrito")) {

                        System.out.println(
                                        "Producto DISPONIBLE");

                        System.out.println(
                                        "Stock      : 1");

                        System.out.println(
                                        "---------------------------------------");

                        return 1;
                }

                /*
                 * =====================================================
                 * NO DETERMINADO
                 * =====================================================
                 */

                System.out.println(
                                "No se pudo determinar el stock");

                System.out.println(
                                "---------------------------------------");

                return null;
        }

}