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

    }

}