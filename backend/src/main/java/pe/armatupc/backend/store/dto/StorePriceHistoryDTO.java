package pe.armatupc.backend.store.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class StorePriceHistoryDTO {

    private Long listingId;

    private String storeName;

    private String storeSlug;

    private List<PriceHistoryDTO> history;

    private PriceHistoryStatsDTO stats;
}