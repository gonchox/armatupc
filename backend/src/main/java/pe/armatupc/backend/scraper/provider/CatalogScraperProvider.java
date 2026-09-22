package pe.armatupc.backend.scraper.provider;

import pe.armatupc.backend.scraper.dto.ScrapedProductData;
import pe.armatupc.backend.store.entity.Store;

import java.util.List;

public interface CatalogScraperProvider {

    boolean supports(Store store);

    List<ScrapedProductData> scrapeCatalog(Store store);

}