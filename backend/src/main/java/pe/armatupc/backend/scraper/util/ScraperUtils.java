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

        String value = text
                .replace("\u00A0", " ")
                .trim();

        /*
         * =========================================================
         * CASO 1: Precio en soles explícito
         *
         * Ejemplos:
         *
         * S/. 328.32
         * (S/. 328.32)
         * S/ 1389.00
         * S/ 3.053,60
         * $ 880,00 (S/ 3.053,60)
         *
         * Si existe S/, tomamos el precio en soles.
         * =========================================================
         */

        int solesIndex = value.lastIndexOf("S/");

        if (solesIndex >= 0) {

            String solesValue = value
                    .substring(solesIndex + 2)
                    .trim();

            /*
             * Eliminar punto de la moneda:
             *
             * S/. 328.32
             *
             * Después de S/ puede quedar:
             *
             * . 328.32
             */

            if (solesValue.startsWith(".")) {
                solesValue = solesValue.substring(1).trim();
            }

            /*
             * Nos quedamos únicamente con la parte numérica.
             */

            java.util.regex.Matcher matcher = java.util.regex.Pattern
                    .compile("[0-9][0-9.,]*")
                    .matcher(solesValue);

            if (!matcher.find()) {

                throw new RuntimeException(
                        "Invalid soles price: " + text);

            }

            solesValue = matcher.group();

            /*
             * Formato peruano:
             *
             * 3.053,60
             *
             * . = miles
             * , = decimal
             *
             * Resultado:
             *
             * 3053.60
             */

            if (solesValue.contains(".")
                    && solesValue.contains(",")) {

                solesValue = solesValue
                        .replace(".", "")
                        .replace(",", ".");

            }

            /*
             * Formato:
             *
             * 328,32
             *
             * Resultado:
             *
             * 328.32
             */

            else if (solesValue.contains(",")) {

                solesValue = solesValue
                        .replace(",", ".");

            }

            /*
             * Formato:
             *
             * 328.32
             *
             * Se deja igual.
             */

            try {

                return new BigDecimal(
                        solesValue.trim());

            } catch (NumberFormatException ex) {

                throw new RuntimeException(
                        "Invalid soles price: " + text,
                        ex);

            }

        }

        /*
         * =========================================================
         * CASO 2: Precio sin S/
         *
         * Ejemplos:
         *
         * 1389.00
         * $299.00
         * 1,031.50
         * =========================================================
         */

        java.util.regex.Matcher matcher = java.util.regex.Pattern
                .compile("[0-9][0-9.,]*")
                .matcher(value);

        String lastNumber = null;

        while (matcher.find()) {

            lastNumber = matcher.group();

        }

        if (lastNumber == null) {

            throw new RuntimeException(
                    "Invalid price: " + text);

        }

        /*
         * Formato con coma como separador de miles:
         *
         * 1,031.50
         *
         * -> 1031.50
         */

        if (lastNumber.contains(",")
                && lastNumber.contains(".")) {

            lastNumber = lastNumber.replace(",", "");

        }

        else if (lastNumber.contains(",")) {

            /*
             * Si solamente hay coma:
             *
             * 328,32 -> 328.32
             */

            lastNumber = lastNumber.replace(",", ".");

        }

        return new BigDecimal(
                lastNumber.trim());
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