package pe.armatupc.backend.store.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import pe.armatupc.backend.store.dto.request.PriceHistoryRequest;
import pe.armatupc.backend.store.dto.response.PriceHistoryResponse;
import pe.armatupc.backend.store.entity.PriceHistory;

import java.util.List;

@Mapper(componentModel = "spring")
public interface PriceHistoryMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "listing", ignore = true)
    @Mapping(target = "scrapedAt", ignore = true)
    PriceHistory toEntity(PriceHistoryRequest request);

    @Mapping(target = "listingId", source = "listing.id")
    PriceHistoryResponse toResponse(PriceHistory priceHistory);

    List<PriceHistoryResponse> toResponse(List<PriceHistory> priceHistories);

}