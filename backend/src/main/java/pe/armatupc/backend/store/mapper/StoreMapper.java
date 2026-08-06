package pe.armatupc.backend.store.mapper;

import org.mapstruct.Mapper;

import pe.armatupc.backend.store.dto.request.StoreRequest;
import pe.armatupc.backend.store.dto.response.StoreResponse;
import pe.armatupc.backend.store.entity.Store;

import java.util.List;

@Mapper(componentModel = "spring")
public interface StoreMapper {

    Store toEntity(StoreRequest request);

    StoreResponse toResponse(Store store);

    List<StoreResponse> toResponse(List<Store> stores);

}