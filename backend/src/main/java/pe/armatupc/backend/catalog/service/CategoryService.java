package pe.armatupc.backend.catalog.service;

import pe.armatupc.backend.catalog.dto.request.CategoryRequest;
import pe.armatupc.backend.catalog.dto.response.CategoryResponse;

import java.util.List;

public interface CategoryService {

    CategoryResponse create(CategoryRequest request);

    List<CategoryResponse> findAll();

    CategoryResponse findById(Long id);

    CategoryResponse update(Long id, CategoryRequest request);

    void delete(Long id);

}
