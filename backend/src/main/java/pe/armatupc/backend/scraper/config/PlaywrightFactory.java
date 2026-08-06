package pe.armatupc.backend.scraper.config;

import com.microsoft.playwright.*;

import jakarta.annotation.PreDestroy;

import org.springframework.stereotype.Component;

@Component
public class PlaywrightFactory {

    private final Playwright playwright;

    private final Browser browser;

    public PlaywrightFactory() {

        playwright = Playwright.create();

        browser = playwright.chromium().launch(

                new BrowserType.LaunchOptions()

                        .setHeadless(true));

    }

    public Browser newBrowser() {

        return browser;

    }

    @PreDestroy
    public void close() {

        browser.close();

        playwright.close();

    }

}