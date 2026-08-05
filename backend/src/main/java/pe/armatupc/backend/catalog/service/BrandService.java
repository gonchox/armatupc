package pe.armatupc.backend.catalog.service;

import pe.armatupc.backend.catalog.dto.request.BrandRequest;
import pe.armatupc.backend.catalog.dto.response.BrandResponse;

import java.util.List;

public interface BrandService {

    BrandResponse create(BrandRequest request);

    List<BrandResponse> findAll();

    BrandResponse findById(Long id);

    BrandResponse update(Long id, BrandRequest request);

    void delete(Long id);

}