package pe.armatupc.backend.catalog.service.impl;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import pe.armatupc.backend.catalog.dto.request.ProductRequest;
import pe.armatupc.backend.catalog.dto.request.ProductFilterRequest;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.store.dto.response.PriceHistoryResponse;
import pe.armatupc.backend.catalog.entity.Brand;
import pe.armatupc.backend.catalog.entity.Category;
import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.catalog.mapper.ProductMapper;
import pe.armatupc.backend.catalog.repository.BrandRepository;
import pe.armatupc.backend.catalog.repository.CategoryRepository;
import pe.armatupc.backend.catalog.repository.ProductRepository;
import pe.armatupc.backend.catalog.service.ProductService;
import pe.armatupc.backend.common.enums.ScrapeResult;

import pe.armatupc.backend.common.constants.EntityNames;
import pe.armatupc.backend.common.constants.ErrorMessages;
import pe.armatupc.backend.common.exception.DuplicateResourceException;
import pe.armatupc.backend.common.exception.ResourceNotFoundException;
import pe.armatupc.backend.store.dto.response.ListingResponse;
import pe.armatupc.backend.store.mapper.ListingMapper;
import pe.armatupc.backend.store.repository.ListingRepository;
import pe.armatupc.backend.store.entity.Listing;
import org.springframework.data.jpa.domain.Specification;

import pe.armatupc.backend.catalog.specification.ProductSpecification;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import pe.armatupc.backend.store.repository.PriceHistoryRepository;
import pe.armatupc.backend.store.mapper.PriceHistoryMapper;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductServiceImpl implements ProductService {

        private final ProductRepository repository;

        private final BrandRepository brandRepository;

        private final CategoryRepository categoryRepository;

        private final ProductMapper mapper;

        private final ListingRepository listingRepository;

        private final ListingMapper listingMapper;

        private final PriceHistoryRepository priceHistoryRepository;

        private final PriceHistoryMapper priceHistoryMapper;

        @Override
        public ProductResponse create(ProductRequest request) {

                validateCreate(request);

                Brand brand = getBrand(request.getBrandId());

                Category category = getCategory(request.getCategoryId());

                Product product = mapper.toEntity(request);

                product.setBrand(brand);
                product.setCategory(category);

                return mapper.toResponse(repository.save(product));

        }

        @Override
        @Transactional(readOnly = true)
        public List<ProductResponse> findAll() {

                return mapper.toResponse(repository.findAll());

        }

        @Override
        @Transactional(readOnly = true)
        public ProductResponse findById(Long id) {

                return mapper.toResponse(getProduct(id));

        }

        @Override
        public ProductResponse update(Long id, ProductRequest request) {

                Product product = getProduct(id);

                validateUpdate(id, request);

                Brand brand = getBrand(request.getBrandId());

                Category category = getCategory(request.getCategoryId());

                product.setBrand(brand);
                product.setCategory(category);

                product.setName(request.getName());
                product.setSlug(request.getSlug());
                product.setSku(request.getSku());
                product.setImageUrl(request.getImageUrl());
                product.setThumbnailUrl(request.getThumbnailUrl());
                product.setDescription(request.getDescription());
                product.setSpecifications(request.getSpecifications());

                return mapper.toResponse(repository.save(product));

        }

        @Override
        public void delete(Long id) {

                repository.delete(getProduct(id));

        }

        @Override
        @Transactional(readOnly = true)
        public List<ListingResponse> getListings(Long productId) {

                getProduct(productId);

                return listingMapper.toResponse(
                                listingRepository.findByProductIdOrderByPriceAsc(productId));

        }

        @Override
        @Transactional(readOnly = true)
        public ListingResponse getBestPrice(Long productId) {

                getProduct(productId);

                Listing listing = listingRepository
                                .findFirstByProductIdAndActiveTrueAndAvailableTrueAndScrapeResultOrderByPriceAsc(
                                                productId,
                                                ScrapeResult.SUCCESS)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                EntityNames.LISTING,
                                                productId));

                return listingMapper.toResponse(listing);

        }

        @Override
        @Transactional(readOnly = true)
        public List<ProductResponse> search(String query) {

                return mapper.toResponse(
                                repository.search(query));

        }

        @Override
        @Transactional(readOnly = true)
        public Page<ProductResponse> findProducts(ProductFilterRequest filter) {

                Sort sort = filter.getDirection().equalsIgnoreCase("desc")
                                ? Sort.by(filter.getSort()).descending()
                                : Sort.by(filter.getSort()).ascending();

                PageRequest pageable = PageRequest.of(
                                filter.getPage(),
                                filter.getSize(),
                                sort);

                Specification<Product> specification = Specification
                                .where(ProductSpecification.isActive())
                                .and(ProductSpecification.hasSearchQuery(filter.getQuery()))
                                .and(ProductSpecification.hasBrand(filter.getBrand()))
                                .and(ProductSpecification.hasCategory(filter.getCategory()))
                                .and(ProductSpecification.hasMinPrice(filter.getMinPrice()))
                                .and(ProductSpecification.hasMaxPrice(filter.getMaxPrice()))
                                .and(ProductSpecification.hasAvailableListing(filter.getAvailable()));

                long start = System.currentTimeMillis();

                Page<Product> products = repository.findAll(specification, pageable);

                long end = System.currentTimeMillis();

                System.out.println(
                                "⏱️ Query products: "
                                                + (end - start)
                                                + " ms");

                return products.map(mapper::toResponse);
        }

        @Override
        @Transactional(readOnly = true)
        public List<ProductResponse> getFeaturedProducts() {

                return mapper.toResponse(
                                repository.findTop10ByActiveTrueOrderByCreatedAtDesc());

        }

        @Override
        @Transactional(readOnly = true)
        public List<ListingResponse> getBestPrices(List<Long> productIds) {

                if (productIds == null || productIds.isEmpty()) {
                        return List.of();
                }

                long start = System.currentTimeMillis();

                List<Listing> listings = listingRepository.findBestPricesWithProductAndStore(
                                productIds,
                                ScrapeResult.SUCCESS);

                long end = System.currentTimeMillis();

                System.out.println(
                                "⏱️ Query best-prices optimizada: "
                                                + (end - start)
                                                + " ms");

                return listingMapper.toResponse(listings);
        }

        @Override
        @Transactional(readOnly = true)
        public Page<ProductResponse> findProductsWithDetails(
                        ProductFilterRequest filter) {

                Sort sort = filter.getDirection().equalsIgnoreCase("desc")
                                ? Sort.by(filter.getSort()).descending()
                                : Sort.by(filter.getSort()).ascending();

                PageRequest pageable = PageRequest.of(
                                filter.getPage(),
                                filter.getSize(),
                                sort);

                Specification<Product> specification = Specification
                                .where(ProductSpecification.isActive())
                                .and(ProductSpecification.hasSearchQuery(filter.getQuery()))
                                .and(ProductSpecification.hasBrand(filter.getBrand()))
                                .and(ProductSpecification.hasCategory(filter.getCategory()))
                                .and(ProductSpecification.hasMinPrice(filter.getMinPrice()))
                                .and(ProductSpecification.hasMaxPrice(filter.getMaxPrice()))
                                .and(ProductSpecification.hasAvailableListing(filter.getAvailable()));

                long start = System.currentTimeMillis();

                Page<Product> products = repository.findAllWithDetails(
                                specification,
                                pageable);

                long end = System.currentTimeMillis();

                System.out.println(
                                "⏱️ Query products optimizada: "
                                                + (end - start)
                                                + " ms");

                return products.map(mapper::toResponse);
        }

        // =========================================================
        // Private Methods
        // =========================================================

        private Product getProduct(Long id) {

                return repository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                EntityNames.PRODUCT,
                                                id));

        }

        private Brand getBrand(Long id) {

                return brandRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                EntityNames.BRAND,
                                                id));

        }

        private Category getCategory(Long id) {

                return categoryRepository.findById(id)
                                .orElseThrow(() -> new ResourceNotFoundException(
                                                EntityNames.CATEGORY,
                                                id));

        }

        private void validateCreate(ProductRequest request) {

                if (repository.existsBySlug(request.getSlug())) {
                        throw new DuplicateResourceException(
                                        ErrorMessages.PRODUCT_SLUG_ALREADY_EXISTS);
                }

                if (repository.existsBySku(request.getSku())) {
                        throw new DuplicateResourceException(
                                        ErrorMessages.PRODUCT_SKU_ALREADY_EXISTS);
                }

        }

        private void validateUpdate(Long id, ProductRequest request) {

                if (repository.existsBySlugAndIdNot(request.getSlug(), id)) {
                        throw new DuplicateResourceException(
                                        ErrorMessages.PRODUCT_SLUG_ALREADY_EXISTS);
                }

                if (repository.existsBySkuAndIdNot(request.getSku(), id)) {
                        throw new DuplicateResourceException(
                                        ErrorMessages.PRODUCT_SKU_ALREADY_EXISTS);
                }

        }

}