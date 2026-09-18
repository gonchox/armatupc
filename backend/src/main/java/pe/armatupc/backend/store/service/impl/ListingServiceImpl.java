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
import pe.armatupc.backend.scraper.dto.ScrapedListingData;
import pe.armatupc.backend.store.dto.request.ListingRequest;
import pe.armatupc.backend.store.dto.response.ListingResponse;
import pe.armatupc.backend.store.entity.Listing;
import pe.armatupc.backend.store.entity.PriceHistory;
import pe.armatupc.backend.store.entity.Store;
import pe.armatupc.backend.store.mapper.ListingMapper;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.repository.PriceHistoryRepository;
import pe.armatupc.backend.store.repository.StoreRepository;
import pe.armatupc.backend.store.service.ListingService;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
@Transactional
public class ListingServiceImpl implements ListingService {

        private final ListingRepository repository;

        private final ProductRepository productRepository;

        private final StoreRepository storeRepository;

        private final ListingMapper mapper;

        private final PriceHistoryRepository priceHistoryRepository;

        // =========================================================
        // CREATE
        // =========================================================

        @Override
        public ListingResponse create(
                        ListingRequest request) {

                validateCreate(request);

                Product product = getProduct(
                                request.getProductId());

                Store store = getStore(
                                request.getStoreId());

                Listing listing = mapper.toEntity(
                                request);

                updateListing(
                                listing,
                                request,
                                product,
                                store);

                listing = persistListing(
                                listing,
                                true);

                return mapper.toResponse(
                                listing);
        }

        // =========================================================
        // FIND ALL
        // =========================================================

        @Override
        @Transactional(readOnly = true)
        public List<ListingResponse> findAll() {

                return mapper.toResponse(
                                repository.findAllWithProductAndStore());

        }

        // =========================================================
        // FIND BY ID
        // =========================================================

        @Override
        @Transactional(readOnly = true)
        public ListingResponse findById(
                        Long id) {

                return mapper.toResponse(
                                getListing(id));

        }

        // =========================================================
        // UPDATE
        // =========================================================

        @Override
        public ListingResponse update(
                        Long id,
                        ListingRequest request) {

                Listing listing = getListing(id);

                validateUpdate(
                                id,
                                request);

                Product product = getProduct(
                                request.getProductId());

                Store store = getStore(
                                request.getStoreId());

                boolean createHistory = shouldCreateHistory(
                                listing,
                                request);

                updateListing(
                                listing,
                                request,
                                product,
                                store);

                listing = persistListing(
                                listing,
                                createHistory);

                return mapper.toResponse(
                                listing);

        }

        // =========================================================
        // DELETE
        // =========================================================

        @Override
        public void delete(
                        Long id) {

                repository.delete(
                                getListing(id));

        }

        // =========================================================
        // UPDATE FROM SCRAPER
        // =========================================================

        @Override
        public Listing updateFromScraper(
                        Long listingId,
                        ScrapedListingData data) {

                Listing listing = getListing(
                                listingId);

                // =====================================================
                // ACTUALIZAR RESULTADO DEL SCRAPING
                // =====================================================

                listing.setScrapeResult(
                                data.result());

                listing.setLastScrapedAt(
                                data.scrapedAt() != null
                                                ? data.scrapedAt()
                                                : LocalDateTime.now());

                // =====================================================
                // PRODUCTO NO ENCONTRADO
                // =====================================================

                /*
                 * Si la tienda devuelve 404/410,
                 * consideramos que el Listing ya no está activo.
                 *
                 * NO eliminamos el Listing de la BD.
                 *
                 * Tampoco modificamos precio, stock o disponibilidad,
                 * ya que esos eran los últimos datos conocidos.
                 */

                if (data.result() == ScrapeResult.NOT_FOUND) {

                        listing.setActive(
                                        false);

                        return persistListing(
                                        listing,
                                        false);

                }

                // =====================================================
                // OTROS ERRORES DE SCRAPING
                // =====================================================

                /*
                 * Un timeout, Cloudflare u otro error
                 * NO significa que el producto haya sido eliminado.
                 *
                 * Por eso mantenemos active como estaba.
                 */

                if (data.result() != ScrapeResult.SUCCESS) {

                        return persistListing(
                                        listing,
                                        false);

                }

                // =====================================================
                // SCRAPING EXITOSO
                // =====================================================

                /*
                 * Si el producto estaba marcado como inactivo
                 * y vuelve a aparecer, lo reactivamos.
                 */

                listing.setActive(
                                true);

                // =====================================================
                // COMPROBAR CAMBIOS
                // =====================================================

                boolean createHistory = listing.getPrice().compareTo(
                                data.price()) != 0

                                ||

                                listing.getCurrency() != data.currency()

                                ||

                                !Objects.equals(
                                                listing.getStock(),
                                                data.stock())

                                ||

                                !Objects.equals(
                                                listing.getAvailable(),
                                                data.available());

                // =====================================================
                // ACTUALIZAR DATOS
                // =====================================================

                listing.setPrice(
                                data.price());

                listing.setCurrency(
                                data.currency());

                listing.setStock(
                                data.stock());

                listing.setAvailable(
                                data.available());

                listing.setLastScrapedAt(
                                data.scrapedAt() != null
                                                ? data.scrapedAt()
                                                : LocalDateTime.now());

                // =====================================================
                // PERSISTIR
                // =====================================================

                return persistListing(
                                listing,
                                createHistory);

        }

        // =========================================================
        // PRIVATE METHODS
        // =========================================================

        private Listing getListing(
                        Long id) {

                return repository.findById(
                                id).orElseThrow(
                                                () -> new ResourceNotFoundException(
                                                                EntityNames.LISTING,
                                                                id));

        }

        private Product getProduct(
                        Long id) {

                return productRepository.findById(
                                id).orElseThrow(
                                                () -> new ResourceNotFoundException(
                                                                EntityNames.PRODUCT,
                                                                id));

        }

        private Store getStore(
                        Long id) {

                return storeRepository.findById(
                                id).orElseThrow(
                                                () -> new ResourceNotFoundException(
                                                                EntityNames.STORE,
                                                                id));

        }

        // =========================================================
        // VALIDATE CREATE
        // =========================================================

        private void validateCreate(
                        ListingRequest request) {

                if (repository.existsByProductIdAndStoreId(
                                request.getProductId(),
                                request.getStoreId())) {

                        throw new DuplicateResourceException(
                                        ErrorMessages.LISTING_ALREADY_EXISTS);

                }

        }

        // =========================================================
        // VALIDATE UPDATE
        // =========================================================

        private void validateUpdate(
                        Long id,
                        ListingRequest request) {

                if (repository.existsByProductIdAndStoreIdAndIdNot(
                                request.getProductId(),
                                request.getStoreId(),
                                id)) {

                        throw new DuplicateResourceException(
                                        ErrorMessages.LISTING_ALREADY_EXISTS);

                }

        }

        // =========================================================
        // UPDATE LISTING
        // =========================================================

        private void updateListing(
                        Listing listing,
                        ListingRequest request,
                        Product product,
                        Store store) {

                listing.setProduct(
                                product);

                listing.setStore(
                                store);

                listing.setProductUrl(
                                request.getProductUrl());

                listing.setAffiliateUrl(
                                request.getAffiliateUrl());

                listing.setStoreSku(
                                request.getStoreSku());

                listing.setPrice(
                                request.getPrice());

                listing.setCurrency(
                                request.getCurrency());

                listing.setStock(
                                request.getStock());

                listing.setAvailable(
                                request.getAvailable());

                listing.setLastScrapedAt(
                                LocalDateTime.now());

                listing.setScrapeResult(
                                ScrapeResult.SUCCESS);

                listing.setActive(
                                true);

        }

        // =========================================================
        // SAVE PRICE HISTORY
        // =========================================================

        private void savePriceHistory(
                        Listing listing) {

                PriceHistory history = PriceHistory.builder()

                                .listing(
                                                listing)

                                .price(
                                                listing.getPrice())

                                .currency(
                                                listing.getCurrency())

                                .stock(
                                                listing.getStock())

                                .available(
                                                listing.getAvailable())

                                .scrapedAt(
                                                listing.getLastScrapedAt())

                                .build();

                priceHistoryRepository.save(
                                history);

        }

        // =========================================================
        // PERSIST LISTING
        // =========================================================

        private Listing persistListing(
                        Listing listing,
                        boolean createHistory) {

                listing = repository.save(
                                listing);

                if (createHistory) {

                        savePriceHistory(
                                        listing);

                }

                return listing;

        }

        // =========================================================
        // SHOULD CREATE HISTORY
        // =========================================================

        private boolean shouldCreateHistory(
                        Listing listing,
                        ListingRequest request) {

                return listing.getPrice().compareTo(
                                request.getPrice()) != 0

                                ||

                                listing.getCurrency() != request.getCurrency()

                                ||

                                !Objects.equals(
                                                listing.getStock(),
                                                request.getStock())

                                ||

                                !Objects.equals(
                                                listing.getAvailable(),
                                                request.getAvailable());

        }

}