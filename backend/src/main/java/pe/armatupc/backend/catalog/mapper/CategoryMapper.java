package pe.armatupc.backend.catalog.mapper;

import org.mapstruct.Mapper;

import pe.armatupc.backend.catalog.dto.request.CategoryRequest;
import pe.armatupc.backend.catalog.dto.response.CategoryResponse;
import pe.armatupc.backend.catalog.entity.Category;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    Category toEntity(CategoryRequest request);

    CategoryResponse toResponse(Category category);

    List<CategoryResponse> toResponse(List<Category> categories);

}
