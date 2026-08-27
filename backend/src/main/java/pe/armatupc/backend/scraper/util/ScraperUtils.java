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
     * Convierte diferentes formatos de precio a BigDecimal.
     *
     * Ejemplos soportados:
     *
     * S/. 256.28
     * S/ 1,031.50
     * S/ 3.053,60
     * S/ 1790.00
     * $ 525.00 ó S/ 1,790.00
     * 1031.50
     * 1,031.50
     */
    public static BigDecimal parsePrice(String text) {

        if (text == null || text.isBlank()) {

            throw new RuntimeException(
                    "Price is empty.");

        }

        String value = text
                .replace("\u00A0", " ")
                .trim();

        // =========================================================
        // BUSCAR PRECIO EN SOLES
        // =========================================================

        int solesIndex = value.lastIndexOf("S/");

        if (solesIndex >= 0) {

            String solesValue = value
                    .substring(
                            solesIndex + 2)
                    .trim();

            // -----------------------------------------------------
            // S/. 328.32
            // -----------------------------------------------------

            if (solesValue.startsWith(".")) {

                solesValue = solesValue
                        .substring(1)
                        .trim();

            }

            // -----------------------------------------------------
            // Extraer número
            // -----------------------------------------------------

            Matcher matcher = Pattern
                    .compile(
                            "[0-9][0-9.,]*")
                    .matcher(
                            solesValue);

            if (!matcher.find()) {

                throw new RuntimeException(
                        "Invalid soles price: " + text);

            }

            solesValue = matcher.group();

            // -----------------------------------------------------
            // NORMALIZAR
            // -----------------------------------------------------

            solesValue = normalizePrice(
                    solesValue);

            try {

                return new BigDecimal(
                        solesValue);

            } catch (NumberFormatException ex) {

                throw new RuntimeException(
                        "Invalid soles price: " + text,
                        ex);

            }

        }

        // =========================================================
        // PRECIO SIN S/
        // =========================================================

        Matcher matcher = Pattern
                .compile(
                        "[0-9][0-9.,]*")
                .matcher(
                        value);

        String lastNumber = null;

        while (matcher.find()) {

            lastNumber = matcher.group();

        }

        if (lastNumber == null) {

            throw new RuntimeException(
                    "Invalid price: " + text);

        }

        // =========================================================
        // NORMALIZAR
        // =========================================================

        lastNumber = normalizePrice(
                lastNumber);

        return new BigDecimal(
                lastNumber.trim());

    }

    /**
     * Normaliza diferentes formatos numéricos.
     *
     * Formatos soportados:
     *
     * 1,790.00 -> 1790.00
     * 3.053,60 -> 3053.60
     * 1,031.50 -> 1031.50
     * 328,32 -> 328.32
     * 328.32 -> 328.32
     * 1,790 -> 1790
     */
    private static String normalizePrice(
            String number) {

        if (number == null
                || number.isBlank()) {

            throw new RuntimeException(
                    "Invalid numeric price.");

        }

        number = number.trim();

        boolean hasComma = number.contains(",");

        boolean hasDot = number.contains(".");

        // =========================================================
        // COMA + PUNTO
        // =========================================================
        //
        // 1,790.00
        // 3.053,60
        //
        // El separador que aparece MÁS A LA DERECHA
        // es el decimal.
        //
        // =========================================================

        if (hasComma
                && hasDot) {

            int lastComma = number.lastIndexOf(",");

            int lastDot = number.lastIndexOf(".");

            // -----------------------------------------------------
            // 1,790.00
            //
            // "." es decimal
            // "," es miles
            //
            // Resultado:
            // 1790.00
            // -----------------------------------------------------

            if (lastDot > lastComma) {

                return number
                        .replace(",", "");

            }

            // -----------------------------------------------------
            // 3.053,60
            //
            // "," es decimal
            // "." es miles
            //
            // Resultado:
            // 3053.60
            // -----------------------------------------------------

            return number
                    .replace(".", "")
                    .replace(",", ".");
        }

        // =========================================================
        // SOLO COMA
        // =========================================================
        //
        // 328,32 -> 328.32
        // 1,790 -> 1790
        //
        // Si hay exactamente 2 dígitos después de la coma,
        // asumimos decimal.
        //
        // Si hay 3 dígitos, asumimos separador de miles.
        // =========================================================

        if (hasComma) {

            int commaIndex = number.lastIndexOf(",");

            int digitsAfterComma = number.length()
                    - commaIndex
                    - 1;

            if (digitsAfterComma == 2) {

                return number
                        .replace(",", ".");

            }

            return number
                    .replace(",", "");
        }

        // =========================================================
        // SOLO PUNTO
        // =========================================================
        //
        // 328.32
        // 1790.00
        //
        // Se mantiene.
        //
        // =========================================================

        return number;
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