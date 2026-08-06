package pe.armatupc.backend.catalog.service;

import pe.armatupc.backend.catalog.dto.request.ProductRequest;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;

import java.util.List;

public interface ProductService {

    ProductResponse create(ProductRequest request);

    List<ProductResponse> findAll();

    ProductResponse findById(Long id);

    ProductResponse update(Long id, ProductRequest request);

    void delete(Long id);

}