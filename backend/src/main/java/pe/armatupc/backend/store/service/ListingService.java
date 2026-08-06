package pe.armatupc.backend.store.service;

import pe.armatupc.backend.store.dto.request.ListingRequest;
import pe.armatupc.backend.store.dto.response.ListingResponse;
import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.store.entity.Listing;

import java.util.Currency;
import java.util.List;
import java.math.BigDecimal;

public interface ListingService {

    ListingResponse create(ListingRequest request);

    List<ListingResponse> findAll();

    ListingResponse findById(Long id);

    ListingResponse update(Long id, ListingRequest request);

    void delete(Long id);

    Listing updateFromScraper(
            Long listingId,
            ScrapedListingData data);

}