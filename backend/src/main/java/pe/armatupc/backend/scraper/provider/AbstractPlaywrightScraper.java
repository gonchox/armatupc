package pe.armatupc.backend.scraper.provider;

import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Response;
import com.microsoft.playwright.options.LoadState;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;
import pe.armatupc.backend.scraper.config.PlaywrightFactory;
import pe.armatupc.backend.scraper.dto.ScrapedListingData;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Slf4j
@RequiredArgsConstructor
public abstract class AbstractPlaywrightScraper
                implements ScraperProvider {

        protected final PlaywrightFactory playwrightFactory;

        @Override
        public ScrapedListingData scrape(String productUrl) {

                BrowserContext context = playwrightFactory
                                .newBrowser()
                                .newContext();

                Page page = context.newPage();

                try {

                        log.info(
                                        "[{}] Opening URL: {}",
                                        getScraperName(),
                                        productUrl);

                        page.setDefaultTimeout(
                                        30000);

                        // =====================================================
                        // ABRIR PÁGINA
                        // =====================================================

                        Response response = page.navigate(
                                        productUrl);

                        page.waitForLoadState(
                                        LoadState.NETWORKIDLE);

                        // =====================================================
                        // PRODUCTO NO ENCONTRADO
                        // =====================================================

                        if (response != null &&
                                        (response.status() == 404 ||
                                                        response.status() == 410)) {

                                log.warn(
                                                "[{}] Product not found. HTTP status: {} - URL: {}",
                                                getScraperName(),
                                                response.status(),
                                                productUrl);

                                return ScrapedListingData.builder()

                                                .result(
                                                                ScrapeResult.NOT_FOUND)

                                                .currency(
                                                                getCurrency())

                                                .scrapedAt(
                                                                LocalDateTime.now())

                                                .message(
                                                                "Product not found in store.")

                                                .build();

                        }

                        // =====================================================
                        // EXTRAER PRECIO
                        // =====================================================

                        BigDecimal price = extractPrice(
                                        page);

                        // =====================================================
                        // EXTRAER STOCK
                        // =====================================================

                        Integer stock = extractStock(
                                        page);

                        // =====================================================
                        // DISPONIBILIDAD
                        // =====================================================

                        /*
                         * null = no se pudo determinar
                         *
                         * 0 = agotado
                         *
                         * > 0 = disponible
                         */

                        Boolean available = stock == null
                                        ? null
                                        : stock > 0;

                        Currency currency = getCurrency();

                        // =====================================================
                        // LOGS
                        // =====================================================

                        log.info(
                                        "[{}] Price      : {}",
                                        getScraperName(),
                                        price);

                        log.info(
                                        "[{}] Currency   : {}",
                                        getScraperName(),
                                        currency);

                        log.info(
                                        "[{}] Stock      : {}",
                                        getScraperName(),
                                        stock);

                        log.info(
                                        "[{}] Available  : {}",
                                        getScraperName(),
                                        available);

                        // =====================================================
                        // RESULTADO
                        // =====================================================

                        return ScrapedListingData.builder()

                                        .price(
                                                        price)

                                        .currency(
                                                        currency)

                                        .stock(
                                                        stock)

                                        .available(
                                                        available)

                                        .result(
                                                        ScrapeResult.SUCCESS)

                                        .scrapedAt(
                                                        LocalDateTime.now())

                                        .message(
                                                        "Product scraped successfully.")

                                        .build();

                } catch (Exception ex) {

                        log.error(
                                        "[{}] Error scraping URL: {}",
                                        getScraperName(),
                                        productUrl,
                                        ex);

                        return ScrapedListingData.builder()

                                        .result(
                                                        ScrapeResult.ERROR)

                                        .currency(
                                                        getCurrency())

                                        .scrapedAt(
                                                        LocalDateTime.now())

                                        .message(
                                                        ex.getMessage())

                                        .build();

                } finally {

                        context.close();

                }

        }

        // =========================================================
        // TEMPLATE METHODS
        // =========================================================

        protected abstract BigDecimal extractPrice(
                        Page page);

        protected abstract Integer extractStock(
                        Page page);

        protected Currency getCurrency() {

                return Currency.PEN;

        }

        protected final String getScraperName() {

                return getClass()
                                .getSimpleName();

        }

}