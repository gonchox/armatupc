package pe.armatupc.backend.store.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import pe.armatupc.backend.store.dto.request.ListingRequest;
import pe.armatupc.backend.store.dto.response.ListingResponse;
import pe.armatupc.backend.store.entity.Listing;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ListingMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "product", ignore = true)
    @Mapping(target = "store", ignore = true)
    @Mapping(target = "lastScrapedAt", ignore = true)
    @Mapping(target = "scrapeResult", ignore = true)
    @Mapping(target = "active", ignore = true)
    Listing toEntity(ListingRequest request);

    @Mapping(target = "productId", source = "product.id")
    @Mapping(target = "productName", source = "product.name")
    @Mapping(target = "storeId", source = "store.id")
    @Mapping(target = "storeName", source = "store.name")
    ListingResponse toResponse(Listing listing);

    List<ListingResponse> toResponse(List<Listing> listings);

}