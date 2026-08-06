package pe.armatupc.backend.store.service;

import pe.armatupc.backend.store.dto.request.ListingRequest;
import pe.armatupc.backend.store.dto.response.ListingResponse;

import java.util.List;

public interface ListingService {

    ListingResponse create(ListingRequest request);

    List<ListingResponse> findAll();

    ListingResponse findById(Long id);

    ListingResponse update(Long id, ListingRequest request);

    void delete(Long id);

}