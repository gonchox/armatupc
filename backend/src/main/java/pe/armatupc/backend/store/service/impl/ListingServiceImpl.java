package pe.armatupc.backend.store.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.catalog.repository.ProductRepository;
import pe.armatupc.backend.common.constants.EntityNames;
import pe.armatupc.backend.common.constants.ErrorMessages;
import pe.armatupc.backend.common.enums.ScrapeResult;
import pe.armatupc.backend.common.exception.DuplicateResourceException;
import pe.armatupc.backend.common.exception.ResourceNotFoundException;
import pe.armatupc.backend.store.dto.request.ListingRequest;
import pe.armatupc.backend.store.dto.response.ListingResponse;
import pe.armatupc.backend.store.entity.Listing;
import pe.armatupc.backend.store.entity.Store;
import pe.armatupc.backend.store.mapper.ListingMapper;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.repository.StoreRepository;
import pe.armatupc.backend.store.service.ListingService;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ListingServiceImpl implements ListingService {

    private final ListingRepository repository;

    private final ProductRepository productRepository;

    private final StoreRepository storeRepository;

    private final ListingMapper mapper;

    @Override
    public ListingResponse create(ListingRequest request) {

        validateCreate(request);

        Product product = getProduct(request.getProductId());

        Store store = getStore(request.getStoreId());

        Listing listing = mapper.toEntity(request);

        updateListing(listing, request, product, store);

        return mapper.toResponse(repository.save(listing));

    }

    @Override
    @Transactional(readOnly = true)
    public List<ListingResponse> findAll() {

        return mapper.toResponse(repository.findAll());

    }

    @Override
    @Transactional(readOnly = true)
    public ListingResponse findById(Long id) {

        return mapper.toResponse(getListing(id));

    }

    @Override
    public ListingResponse update(Long id, ListingRequest request) {

        Listing listing = getListing(id);

        validateUpdate(id, request);

        Product product = getProduct(request.getProductId());

        Store store = getStore(request.getStoreId());

        updateListing(listing, request, product, store);

        return mapper.toResponse(repository.save(listing));

    }

    @Override
    public void delete(Long id) {

        repository.delete(getListing(id));

    }

    // =========================================================
    // Private Methods
    // =========================================================

    private Listing getListing(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.LISTING,
                        id));

    }

    private Product getProduct(Long id) {

        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.PRODUCT,
                        id));

    }

    private Store getStore(Long id) {

        return storeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.STORE,
                        id));

    }

    private void validateCreate(ListingRequest request) {

        if (repository.existsByProductIdAndStoreId(
                request.getProductId(),
                request.getStoreId())) {

            throw new DuplicateResourceException(
                    ErrorMessages.LISTING_ALREADY_EXISTS);

        }

    }

    private void validateUpdate(Long id, ListingRequest request) {

        if (repository.existsByProductIdAndStoreIdAndIdNot(
                request.getProductId(),
                request.getStoreId(),
                id)) {

            throw new DuplicateResourceException(
                    ErrorMessages.LISTING_ALREADY_EXISTS);

        }

    }

    private void updateListing(
            Listing listing,
            ListingRequest request,
            Product product,
            Store store) {

        listing.setProduct(product);
        listing.setStore(store);

        listing.setProductUrl(request.getProductUrl());
        listing.setAffiliateUrl(request.getAffiliateUrl());
        listing.setStoreSku(request.getStoreSku());

        listing.setPrice(request.getPrice());
        listing.setCurrency(request.getCurrency());

        listing.setStock(request.getStock());
        listing.setAvailable(request.getAvailable());

        listing.setLastScrapedAt(LocalDateTime.now());
        listing.setScrapeResult(ScrapeResult.SUCCESS);

    }

}