package pe.armatupc.backend.store.service;

import pe.armatupc.backend.store.dto.PriceHistoryDTO;

import java.util.List;

public interface PriceHistoryService {

    List<PriceHistoryDTO> getHistoryByProductSlug(String slug);

}