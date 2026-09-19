package pe.armatupc.backend.scraper.constants;

public final class Selectors {

    private Selectors() {
    }

    public static final class MemoryKings {

        public static final String PRICE = "div.price.pt-1";

        public static final String STOCK = "div.body-text:has-text('Stock:') strong";

    }

    public static final class Impacto {

        public static final String PRICE = "span.text-gray-900.font-bold.text-4xl.tracking-tight";

        public static final String STOCK_CONTAINER = "div.flex.items-center.gap-1\\.5.flex-wrap";

    }

    public static final class CompuVision {

        private CompuVision() {
        }

        public static final String PRICE_BOX = "div.product_price";

    }

    public static final class Infotec {

        private Infotec() {
        }

        public static final String PRICE = "span.product-price.current-price-value";

        public static final String STOCK = "[data-stock]";

    }

    public static final class Cybercat {

        private Cybercat() {
        }

        public static final String PRICE = "ins.font-size-36.text-decoration-none:has-text('S/')";

        public static final String STOCK = "span.text-green.font-weight-bold";

    }

    public static final class CycComputer {

        private CycComputer() {
        }

        public static final String PRICE = "div.current-price span[itemprop='price']";

        public static final String STOCK = "span[data-stock]";

    }

    public static class GrupoComputerShop {

        public static final String PRICE = ".product-prices-wrapper:first-of-type .current-price";

        public static final String STOCK = ".product-quantities span[data-stock]";

    }

    public static class PCFactory {

        public static final String PRICE = "p.detail__prices__cash";

        public static final String STOCK = "p.detail__info__stock";

    }

    public static class Maqtech {

        public static final String PRICE = ".wmc-approximately";

        public static final String ADD_TO_CART = "button.single_add_to_cart_button";

        public static final String OUT_OF_STOCK = ".out-of-stock";
    }

    public static class EmSolutions {

        public static final String PRICE = "p.price .woocommerce-Price-amount";

        public static final String ADD_TO_CART = "button.single_add_to_cart_button";

        public static final String OUT_OF_STOCK = ".out-of-stock";
    }

}