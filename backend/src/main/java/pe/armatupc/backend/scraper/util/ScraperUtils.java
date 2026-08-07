package pe.armatupc.backend.scraper.util;

import com.microsoft.playwright.Locator;
import com.microsoft.playwright.Page;

import java.math.BigDecimal;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class ScraperUtils {

    private ScraperUtils() {
    }

    /**
     * Obtiene un locator obligatorio.
     */
    public static Locator getRequiredLocator(
            Page page,
            String selector,
            String elementName) {

        Locator locator = page.locator(selector);

        if (locator.count() == 0) {
            throw new RuntimeException(elementName + " not found.");
        }

        return locator;

    }

    /**
     * Convierte:
     *
     * S/. 256.28
     * S/ 1,031.50
     * 1031.50
     *
     * a BigDecimal.
     */
    public static BigDecimal parsePrice(String text) {

        if (text == null || text.isBlank()) {
            throw new RuntimeException("Price is empty.");
        }

        /*
         * Extrae TODOS los precios encontrados.
         *
         * Ejemplos:
         *
         * S/. 256.28
         * S/ 1,031.50
         * $299.00 ó S/ 1,031.50
         * Antes S/.304.44 Ahora S/.256.28
         */

        Pattern pattern = Pattern.compile("(\\d{1,3}(?:,\\d{3})*\\.\\d{2})");

        Matcher matcher = pattern.matcher(text);

        BigDecimal lastPrice = null;

        while (matcher.find()) {

            String value = matcher.group(1)

                    .replace(",", "");

            lastPrice = new BigDecimal(value);

        }

        if (lastPrice == null) {
            throw new RuntimeException("Invalid price: " + text);
        }

        return lastPrice;

    }

    /**
     * Convierte:
     *
     * 10+
     * 10 +
     * 5
     * 0
     *
     * a Integer.
     */
    public static Integer parseStock(String text) {

        if (text == null || text.isBlank()) {
            return 0;
        }

        text = text.toLowerCase();

        if (text.contains("sin")) {
            return 0;
        }

        Matcher matcher = Pattern.compile("\\d+").matcher(text);

        if (matcher.find()) {
            return Integer.parseInt(matcher.group());
        }

        return 0;

    }

    /**
     * Devuelve true si hay stock.
     */
    public static boolean isAvailable(Integer stock) {

        return stock != null && stock > 0;

    }

}