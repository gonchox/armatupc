package pe.armatupc.backend.catalog.mapper;

import org.mapstruct.Mapper;

import pe.armatupc.backend.catalog.dto.request.BrandRequest;
import pe.armatupc.backend.catalog.dto.response.BrandResponse;
import pe.armatupc.backend.catalog.entity.Brand;

import java.util.List;

@Mapper(componentModel = "spring")
public interface BrandMapper {

    Brand toEntity(BrandRequest request);

    BrandResponse toResponse(Brand brand);

    List<BrandResponse> toResponse(List<Brand> brands);

}