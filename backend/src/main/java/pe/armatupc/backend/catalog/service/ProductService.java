package pe.armatupc.backend.catalog.service;

import pe.armatupc.backend.catalog.dto.request.ProductRequest;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.store.dto.response.ListingResponse;

import java.util.List;

public interface ProductService {

    ProductResponse create(ProductRequest request);

    List<ProductResponse> findAll();

    ProductResponse findById(Long id);

    ProductResponse update(Long id, ProductRequest request);

    void delete(Long id);

    List<ListingResponse> getListings(Long productId);

    ListingResponse getBestPrice(Long productId);

    List<ProductResponse> search(String query);

    List<ProductResponse> findProducts(
            String query,
            Long brandId,
            Long categoryId);

}