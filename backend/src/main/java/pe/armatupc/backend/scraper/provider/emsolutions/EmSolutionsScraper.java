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

    public EmSolutionsScraper(
            PlaywrightFactory playwrightFactory) {

        super(playwrightFactory);

    }

    // =========================================================
    // SUPPORTS
    // =========================================================

    @Override
    public boolean supports(Store store) {

        return "emsolutions"
                .equalsIgnoreCase(
                        store.getSlug());

    }

    // =========================================================
    // PRICE
    // =========================================================

    @Override
    protected BigDecimal extractPrice(Page page) {

        Locator priceLocator = page
                .locator(
                        Selectors.EmSolutions.PRICE);

        // =====================================================
        // VALIDAR EXISTENCIA
        // =====================================================

        if (priceLocator.count() == 0) {

            throw new RuntimeException(
                    "No se encontró el precio en EM Solutions");

        }

        /*
         * =====================================================
         * EM SOLUTIONS
         *
         * En productos con descuento podemos encontrar:
         *
         * S/2,099.00 <- precio anterior
         * S/1,899.00 <- precio actual
         *
         * Por eso utilizamos el último elemento encontrado.
         * =====================================================
         */

        Locator selectedPrice = priceLocator.last();

        String rawPrice = selectedPrice.textContent();

        System.out.println(
                "---------------- PRICE ----------------");

        System.out.println(
                "Elementos encontrados: "
                        + priceLocator.count());

        System.out.println(
                "Precio seleccionado: "
                        + rawPrice);

        System.out.println(
                "---------------------------------------");

        // =====================================================
        // VALIDAR PRECIO
        // =====================================================

        if (rawPrice == null
                || rawPrice.isBlank()) {

            throw new RuntimeException(
                    "Precio vacío en EM Solutions");

        }

        // =====================================================
        // LIMPIAR
        // =====================================================

        String cleanPrice = rawPrice
                .replace(
                        "\u00A0",
                        " ")
                .replace(
                        "S/",
                        "")
                .trim();

        System.out.println(
                "---------- CLEAN PRICE -----------------");

        System.out.println(
                cleanPrice);

        System.out.println(
                "----------------------------------------");

        // =====================================================
        // EXTRAER ÚNICAMENTE EL NÚMERO
        // =====================================================

        java.util.regex.Matcher matcher = java.util.regex.Pattern
                .compile(
                        "[0-9][0-9.,]*")
                .matcher(
                        cleanPrice);

        if (!matcher.find()) {

            throw new RuntimeException(
                    "No se encontró un valor numérico en EM Solutions: "
                            + rawPrice);

        }

        cleanPrice = matcher.group();

        // =====================================================
        // NORMALIZAR PRECIO
        // =====================================================

        cleanPrice = normalizePrice(
                cleanPrice);

        System.out.println(
                "---------- NORMALIZED PRICE ------------");

        System.out.println(
                cleanPrice);

        System.out.println(
                "----------------------------------------");

        // =====================================================
        // BIG DECIMAL
        // =====================================================

        try {

            BigDecimal price = new BigDecimal(
                    cleanPrice);

            System.out.println(
                    "---------- FINAL PRICE -----------------");

            System.out.println(
                    price);

            System.out.println(
                    "----------------------------------------");

            return price;

        } catch (NumberFormatException e) {

            throw new RuntimeException(
                    "Precio inválido en EM Solutions: "
                            + cleanPrice,
                    e);

        }

    }

    // =========================================================
    // NORMALIZAR PRECIO
    // =========================================================

    private String normalizePrice(
            String number) {

        if (number == null
                || number.isBlank()) {

            throw new RuntimeException(
                    "Precio vacío");

        }

        number = number.trim();

        boolean hasComma = number.contains(",");

        boolean hasDot = number.contains(".");

        // =====================================================
        // COMA + PUNTO
        // =====================================================
        //
        // 2,099.00
        // 1,899.00
        //
        // Formato:
        //
        // , = miles
        // . = decimal
        //
        // Resultado:
        //
        // 2099.00
        // 1899.00
        // =====================================================

        if (hasComma
                && hasDot) {

            int lastComma = number.lastIndexOf(",");

            int lastDot = number.lastIndexOf(".");

            if (lastDot > lastComma) {

                return number
                        .replace(
                                ",",
                                "");

            }

            // =================================================
            // Formato europeo
            //
            // 2.099,00
            //
            // . = miles
            // , = decimal
            // =================================================

            return number
                    .replace(
                            ".",
                            "")
                    .replace(
                            ",",
                            ".");

        }

        // =====================================================
        // SOLO COMA
        // =====================================================
        //
        // 2,099
        // 328,32
        //
        // Si hay 3 dígitos después de la coma:
        // separador de miles.
        //
        // Si hay 2:
        // separador decimal.
        // =====================================================

        if (hasComma) {

            int commaIndex = number.lastIndexOf(",");

            int digitsAfterComma = number.length()
                    - commaIndex
                    - 1;

            if (digitsAfterComma == 2) {

                return number
                        .replace(
                                ",",
                                ".");

            }

            return number
                    .replace(
                            ",",
                            "");

        }

        // =====================================================
        // SOLO PUNTO
        // =====================================================
        //
        // 1899.00
        // 599.90
        //
        // Se mantiene.
        // =====================================================

        return number;

    }

    // =========================================================
    // STOCK
    // =========================================================

    @Override
    protected Integer extractStock(Page page) {

        /*
         * Primero verificamos si existe un indicador
         * explícito de producto agotado.
         */

        Locator outOfStock = page
                .locator(
                        Selectors.EmSolutions.OUT_OF_STOCK)
                .first();

        if (outOfStock.count() > 0
                && outOfStock.isVisible()) {

            System.out.println(
                    "---------------- STOCK ----------------");

            System.out.println(
                    "Producto agotado");

            System.out.println(
                    "---------------------------------------");

            return 0;

        }

        /*
         * Si existe el botón "Añadir al carrito",
         * consideramos que el producto está disponible.
         */

        Locator addToCart = page
                .locator(
                        Selectors.EmSolutions.ADD_TO_CART)
                .first();

        if (addToCart.count() > 0
                && addToCart.isVisible()) {

            System.out.println(
                    "---------------- STOCK ----------------");

            System.out.println(
                    "Producto disponible");

            System.out.println(
                    "---------------------------------------");

            return 1;

        }

        System.out.println(
                "---------------- STOCK ----------------");

        System.out.println(
                "No se pudo determinar disponibilidad");

        System.out.println(
                "---------------------------------------");

        return null;

    }

}