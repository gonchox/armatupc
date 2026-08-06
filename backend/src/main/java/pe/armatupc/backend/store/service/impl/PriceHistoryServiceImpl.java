package pe.armatupc.backend.store.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.common.constants.EntityNames;
import pe.armatupc.backend.common.exception.ResourceNotFoundException;
import pe.armatupc.backend.store.dto.request.PriceHistoryRequest;
import pe.armatupc.backend.store.dto.response.PriceHistoryResponse;
import pe.armatupc.backend.store.entity.Listing;
import pe.armatupc.backend.store.entity.PriceHistory;
import pe.armatupc.backend.store.mapper.PriceHistoryMapper;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.repository.PriceHistoryRepository;
import pe.armatupc.backend.store.service.PriceHistoryService;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PriceHistoryServiceImpl implements PriceHistoryService {

    private final PriceHistoryRepository repository;

    private final ListingRepository listingRepository;

    private final PriceHistoryMapper mapper;

    @Override
    public PriceHistoryResponse create(PriceHistoryRequest request) {

        Listing listing = getListing(request.getListingId());

        PriceHistory priceHistory = mapper.toEntity(request);

        priceHistory.setListing(listing);
        priceHistory.setScrapedAt(LocalDateTime.now());

        return mapper.toResponse(repository.save(priceHistory));

    }

    @Override
    @Transactional(readOnly = true)
    public List<PriceHistoryResponse> findAll() {

        return mapper.toResponse(repository.findAll());

    }

    @Override
    @Transactional(readOnly = true)
    public PriceHistoryResponse findById(Long id) {

        return mapper.toResponse(getPriceHistory(id));

    }

    @Override
    @Transactional(readOnly = true)
    public List<PriceHistoryResponse> findByListing(Long listingId) {

        return mapper.toResponse(
                repository.findByListingIdOrderByScrapedAtDesc(listingId));

    }

    @Override
    public void delete(Long id) {

        repository.delete(getPriceHistory(id));

    }

    // =========================================================
    // Private Methods
    // =========================================================

    private PriceHistory getPriceHistory(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.PRICE_HISTORY,
                        id));

    }

    private Listing getListing(Long id) {

        return listingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        EntityNames.LISTING,
                        id));

    }

}