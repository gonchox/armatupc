package pe.armatupc.backend.store.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class ProductPriceHistoryResponseDTO {

    private Long productId;

    private String productName;

    private String productSlug;

    private List<StorePriceHistoryDTO> stores;
}