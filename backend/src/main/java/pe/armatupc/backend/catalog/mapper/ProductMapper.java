package pe.armatupc.backend.catalog.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import pe.armatupc.backend.catalog.dto.request.ProductRequest;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.catalog.entity.Product;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    // ============================================
    // Request -> Entity
    // ============================================

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "brand", ignore = true)
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "active", ignore = true)
    Product toEntity(ProductRequest request);

    // ============================================
    // Entity -> Response
    // ============================================

    @Mapping(target = "brandId", source = "brand.id")
    @Mapping(target = "brandName", source = "brand.name")
    @Mapping(target = "categoryId", source = "category.id")
    @Mapping(target = "categoryName", source = "category.name")
    ProductResponse toResponse(Product product);

    List<ProductResponse> toResponse(List<Product> products);

}