package pe.armatupc.backend.dashboard.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import pe.armatupc.backend.dashboard.dto.response.LatestProductResponse;
import pe.armatupc.backend.catalog.entity.Product;

import java.util.List;

@Mapper(componentModel = "spring")
public interface DashboardMapper {

    @Mapping(target = "brandName", source = "brand.name")
    @Mapping(target = "categoryName", source = "category.name")
    LatestProductResponse toLatestProduct(Product product);

    List<LatestProductResponse> toLatestProducts(List<Product> products);

}