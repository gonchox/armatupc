package pe.armatupc.backend.store.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.store.dto.request.StoreRequest;
import pe.armatupc.backend.store.dto.response.StoreResponse;
import pe.armatupc.backend.store.entity.Store;
import pe.armatupc.backend.store.mapper.StoreMapper;
import pe.armatupc.backend.store.repository.StoreRepository;
import pe.armatupc.backend.store.service.StoreService;
import pe.armatupc.backend.common.constants.EntityNames;
import pe.armatupc.backend.common.constants.ErrorMessages;
import pe.armatupc.backend.common.exception.DuplicateResourceException;
import pe.armatupc.backend.common.exception.ResourceNotFoundException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class StoreServiceImpl implements StoreService {

    private final StoreRepository repository;
    private final StoreMapper mapper;

    @Override
    public StoreResponse create(StoreRequest request) {

        validateCreate(request);

        Store store = mapper.toEntity(request);

        return mapper.toResponse(repository.save(store));
    }

    @Override
    @Transactional(readOnly = true)
    public List<StoreResponse> findAll() {

        return mapper.toResponse(repository.findAll());

    }

    @Override
    @Transactional(readOnly = true)
    public StoreResponse findById(Long id) {

        return mapper.toResponse(getStore(id));

    }

    @Override
    public StoreResponse update(Long id, StoreRequest request) {

        Store store = getStore(id);

        validateUpdate(id, request);

        store.setName(request.getName());
        store.setSlug(request.getSlug());
        store.setLogoUrl(request.getLogoUrl());
        store.setWebsite(request.getWebsite());

        return mapper.toResponse(repository.save(store));

    }

    @Override
    public void delete(Long id) {

        repository.delete(getStore(id));

    }

    // =========================================================
    // Private Methods
    // =========================================================

    private Store getStore(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.STORE,
                        id));

    }

    private void validateCreate(StoreRequest request) {

        if (repository.existsByName(request.getName())) {
            throw new DuplicateResourceException(
                    ErrorMessages.STORE_NAME_ALREADY_EXISTS);
        }

        if (repository.existsBySlug(request.getSlug())) {
            throw new DuplicateResourceException(
                    ErrorMessages.STORE_SLUG_ALREADY_EXISTS);
        }

    }

    private void validateUpdate(Long id, StoreRequest request) {

        if (repository.existsByNameAndIdNot(request.getName(), id)) {
            throw new DuplicateResourceException(
                    ErrorMessages.STORE_NAME_ALREADY_EXISTS);
        }

        if (repository.existsBySlugAndIdNot(request.getSlug(), id)) {
            throw new DuplicateResourceException(
                    ErrorMessages.STORE_SLUG_ALREADY_EXISTS);
        }

    }

}