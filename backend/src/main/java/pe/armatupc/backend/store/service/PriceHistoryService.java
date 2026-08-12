package pe.armatupc.backend.store.service;

import pe.armatupc.backend.store.dto.ProductPriceHistoryResponseDTO;

public interface PriceHistoryService {

    ProductPriceHistoryResponseDTO getHistoryByProductSlug(String slug);

}