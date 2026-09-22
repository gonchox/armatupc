package pe.armatupc.backend.scraper.service;

import pe.armatupc.backend.scraper.dto.ScrapedProductData;
import pe.armatupc.backend.store.entity.Store;

import java.util.List;

public interface CatalogSyncService {

    /**
     * Sincroniza los productos descubiertos
     * desde el catálogo de una tienda.
     */
    void syncCatalog(
            Store store,
            List<ScrapedProductData> products);

}