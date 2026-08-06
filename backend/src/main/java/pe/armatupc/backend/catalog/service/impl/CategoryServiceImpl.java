package pe.armatupc.backend.catalog.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.dto.request.CategoryRequest;
import pe.armatupc.backend.catalog.dto.response.CategoryResponse;
import pe.armatupc.backend.catalog.entity.Category;
import pe.armatupc.backend.catalog.mapper.CategoryMapper;
import pe.armatupc.backend.catalog.repository.CategoryRepository;
import pe.armatupc.backend.catalog.service.CategoryService;
import pe.armatupc.backend.common.constants.EntityNames;
import pe.armatupc.backend.common.constants.ErrorMessages;
import pe.armatupc.backend.common.exception.DuplicateResourceException;
import pe.armatupc.backend.common.exception.ResourceNotFoundException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository repository;
    private final CategoryMapper mapper;

    @Override
    public CategoryResponse create(CategoryRequest request) {

        validateCreate(request);

        Category category = mapper.toEntity(request);

        return mapper.toResponse(repository.save(category));
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryResponse> findAll() {

        return mapper.toResponse(repository.findAll());

    }

    @Override
    @Transactional(readOnly = true)
    public CategoryResponse findById(Long id) {

        return mapper.toResponse(getCategory(id));

    }

    @Override
    public CategoryResponse update(Long id, CategoryRequest request) {

        Category category = getCategory(id);

        validateUpdate(id, request);

        category.setName(request.getName());
        category.setSlug(request.getSlug());

        return mapper.toResponse(repository.save(category));

    }

    @Override
    public void delete(Long id) {

        repository.delete(getCategory(id));

    }

    // =========================================================
    // Private Methods
    // =========================================================

    private Category getCategory(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.CATEGORY,
                        id));

    }

    private void validateCreate(CategoryRequest request) {

        if (repository.existsByName(request.getName())) {
            throw new DuplicateResourceException(
                    ErrorMessages.CATEGORY_NAME_ALREADY_EXISTS);
        }

        if (repository.existsBySlug(request.getSlug())) {
            throw new DuplicateResourceException(
                    ErrorMessages.CATEGORY_SLUG_ALREADY_EXISTS);
        }

    }

    private void validateUpdate(Long id, CategoryRequest request) {

        if (repository.existsByNameAndIdNot(request.getName(), id)) {
            throw new DuplicateResourceException(
                    ErrorMessages.CATEGORY_NAME_ALREADY_EXISTS);
        }

        if (repository.existsBySlugAndIdNot(request.getSlug(), id)) {
            throw new DuplicateResourceException(
                    ErrorMessages.CATEGORY_SLUG_ALREADY_EXISTS);
        }

    }

}
