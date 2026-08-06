package pe.armatupc.backend.store.service;

import pe.armatupc.backend.store.dto.request.PriceHistoryRequest;
import pe.armatupc.backend.store.dto.response.PriceHistoryResponse;

import java.util.List;

public interface PriceHistoryService {

    PriceHistoryResponse create(PriceHistoryRequest request);

    List<PriceHistoryResponse> findAll();

    PriceHistoryResponse findById(Long id);

    List<PriceHistoryResponse> findByListing(Long listingId);

    void delete(Long id);

}