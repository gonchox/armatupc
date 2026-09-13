package pe.armatupc.backend.ai.tools;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import pe.armatupc.backend.store.dto.response.ListingResponse;
import pe.armatupc.backend.catalog.service.ProductService;

import java.util.List;

@Component
@RequiredArgsConstructor
public class GetProductPricesTool {

    private final ProductService productService;

    public List<ListingResponse> getPrices(List<Long> productIds) {

        if (productIds == null || productIds.isEmpty()) {
            return List.of();
        }

        return productService.getBestPrices(productIds);
    }
}