package pe.armatupc.backend.store.service;

import pe.armatupc.backend.store.dto.request.StoreRequest;
import pe.armatupc.backend.store.dto.response.StoreResponse;

import java.util.List;

public interface StoreService {

    StoreResponse create(StoreRequest request);

    List<StoreResponse> findAll();

    StoreResponse findById(Long id);

    StoreResponse update(Long id, StoreRequest request);

    void delete(Long id);

}