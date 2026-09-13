package pe.armatupc.backend.ai.tools;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import pe.armatupc.backend.catalog.dto.request.ProductFilterRequest;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.catalog.service.ProductService;

import java.util.List;

@Component
@RequiredArgsConstructor
public class SearchProductsTool {

    private final ProductService productService;

    public List<ProductResponse> search(
            String query,
            Double minPrice,
            Double maxPrice,
            Boolean available) {

        ProductFilterRequest filter = ProductFilterRequest.builder()
                .query(query)
                .minPrice(minPrice)
                .maxPrice(maxPrice)
                .available(available != null && available)
                .page(0)
                .size(20)
                .sort("name")
                .direction("asc")
                .build();

        return productService
                .findProductsWithDetails(filter)
                .getContent();
    }
}