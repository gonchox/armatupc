package pe.armatupc.backend.catalog.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.dto.request.BrandRequest;
import pe.armatupc.backend.catalog.dto.response.BrandResponse;
import pe.armatupc.backend.catalog.entity.Brand;
import pe.armatupc.backend.catalog.mapper.BrandMapper;
import pe.armatupc.backend.catalog.repository.BrandRepository;
import pe.armatupc.backend.catalog.service.BrandService;
import pe.armatupc.backend.common.constants.EntityNames;
import pe.armatupc.backend.common.constants.ErrorMessages;
import pe.armatupc.backend.common.exception.DuplicateResourceException;
import pe.armatupc.backend.common.exception.ResourceNotFoundException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BrandServiceImpl implements BrandService {

    private final BrandRepository repository;
    private final BrandMapper mapper;

    @Override
    public BrandResponse create(BrandRequest request) {

        validateCreate(request);

        Brand brand = mapper.toEntity(request);

        return mapper.toResponse(repository.save(brand));
    }

    @Override
    @Transactional(readOnly = true)
    public List<BrandResponse> findAll() {

        return mapper.toResponse(repository.findAll());

    }

    @Override
    @Transactional(readOnly = true)
    public BrandResponse findById(Long id) {

        return mapper.toResponse(getBrand(id));

    }

    @Override
    public BrandResponse update(Long id, BrandRequest request) {

        Brand brand = getBrand(id);

        validateUpdate(id, request);

        brand.setName(request.getName());
        brand.setSlug(request.getSlug());
        brand.setLogoUrl(request.getLogoUrl());
        brand.setWebsite(request.getWebsite());

        return mapper.toResponse(repository.save(brand));

    }

    @Override
    public void delete(Long id) {

        repository.delete(getBrand(id));

    }

    // =========================================================
    // Private Methods
    // =========================================================

    private Brand getBrand(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.BRAND,
                        id));

    }

    private void validateCreate(BrandRequest request) {

        if (repository.existsByName(request.getName())) {
            throw new DuplicateResourceException(
                    ErrorMessages.BRAND_NAME_ALREADY_EXISTS);
        }

        if (repository.existsBySlug(request.getSlug())) {
            throw new DuplicateResourceException(
                    ErrorMessages.BRAND_SLUG_ALREADY_EXISTS);
        }

    }

    private void validateUpdate(Long id, BrandRequest request) {

        if (repository.existsByNameAndIdNot(request.getName(), id)) {
            throw new DuplicateResourceException(
                    ErrorMessages.BRAND_NAME_ALREADY_EXISTS);
        }

        if (repository.existsBySlugAndIdNot(request.getSlug(), id)) {
            throw new DuplicateResourceException(
                    ErrorMessages.BRAND_SLUG_ALREADY_EXISTS);
        }

    }

}