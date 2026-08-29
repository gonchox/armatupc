package pe.armatupc.backend.catalog.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.catalog.dto.request.ProductRequest;
import pe.armatupc.backend.catalog.dto.request.ProductFilterRequest;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.catalog.service.ProductService;
import pe.armatupc.backend.store.dto.response.ListingResponse;

import pe.armatupc.backend.common.constants.ApiMessages;
import pe.armatupc.backend.common.constants.ApiRoutes;
import pe.armatupc.backend.common.dto.ApiResponse;
import pe.armatupc.backend.store.dto.response.PriceHistoryResponse;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springdoc.core.annotations.ParameterObject;

import java.util.List;

@Tag(name = "Products", description = "Endpoints for product management.")
@RestController
@RequestMapping(ApiRoutes.PRODUCTS)
@RequiredArgsConstructor
public class ProductController {

        private final ProductService service;

        // =========================================================
        // CREATE
        // =========================================================

        @Operation(summary = "Create a new product", description = "Creates a new product in the catalog.")
        @PostMapping
        public ResponseEntity<ApiResponse<ProductResponse>> create(
                        @Valid @RequestBody ProductRequest request) {

                ProductResponse response = service.create(request);

                return ResponseEntity.status(HttpStatus.CREATED)
                                .body(ApiResponse.success(
                                                ApiMessages.PRODUCT_CREATED,
                                                response));
        }

        @Operation(summary = "Get featured products", description = "Returns the latest active products.")
        @GetMapping("/featured")
        public ResponseEntity<ApiResponse<List<ProductResponse>>> getFeaturedProducts() {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.PRODUCTS_FOUND,
                                                service.getFeaturedProducts()));
        }

        // =========================================================
        // READ
        // =========================================================

        // @Operation(summary = "Get all products", description = "Returns all
        // registered products.")
        // @GetMapping
        // public ResponseEntity<ApiResponse<List<ProductResponse>>> findAll() {

        // return ResponseEntity.ok(
        // ApiResponse.success(
        // ApiMessages.PRODUCTS_FOUND,
        // service.findAll()));
        // }

        @Operation(summary = "Get product by ID", description = "Returns a product by its identifier.")
        @GetMapping("/{id}")
        public ResponseEntity<ApiResponse<ProductResponse>> findById(
                        @PathVariable("id") Long id) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.PRODUCT_FOUND,
                                                service.findById(id)));
        }

        // =========================================================
        // UPDATE
        // =========================================================

        @Operation(summary = "Update product", description = "Updates an existing product.")
        @PutMapping("/{id}")
        public ResponseEntity<ApiResponse<ProductResponse>> update(
                        @PathVariable("id") Long id,
                        @Valid @RequestBody ProductRequest request) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.PRODUCT_UPDATED,
                                                service.update(id, request)));
        }

        // =========================================================
        // DELETE
        // =========================================================

        @Operation(summary = "Delete product", description = "Deletes a product by its identifier.")
        @DeleteMapping("/{id}")
        public ResponseEntity<ApiResponse<Void>> delete(
                        @PathVariable("id") Long id) {

                service.delete(id);

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.PRODUCT_DELETED,
                                                null));
        }

        @Operation(summary = "Get product listings", description = "Returns all listings of a product ordered by price.")
        @GetMapping("/{id}/listings")
        public ResponseEntity<ApiResponse<List<ListingResponse>>> getListings(
                        @PathVariable Long id) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.LISTINGS_FOUND,
                                                service.getListings(id)));
        }

        @Operation(summary = "Get best product price", description = "Returns the cheapest available listing of a product.")
        @GetMapping("/{id}/best-price")
        public ResponseEntity<ApiResponse<ListingResponse>> getBestPrice(
                        @PathVariable Long id) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.LISTING_FOUND,
                                                service.getBestPrice(id)));
        }

        @Operation(summary = "Get best prices for multiple products", description = "Returns the cheapest available listing for each product.")
        @GetMapping("/best-prices")
        public ResponseEntity<ApiResponse<List<ListingResponse>>> getBestPrices(
                        @RequestParam List<Long> productIds) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.LISTINGS_FOUND,
                                                service.getBestPrices(productIds)));
        }

        @Operation(summary = "Search products", description = "Searches products by name.")
        @GetMapping("/search")
        public ResponseEntity<ApiResponse<List<ProductResponse>>> search(
                        @RequestParam String query) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.PRODUCTS_FOUND,
                                                service.search(query)));

        }

        @GetMapping
        public ResponseEntity<ApiResponse<Page<ProductResponse>>> findProducts(

                        @ParameterObject ProductFilterRequest filter) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.PRODUCTS_FOUND,
                                                service.findProducts(filter)));
        }

        @Operation(summary = "Get products with details", description = "Returns products with brand and category loaded in the same query.")
        @GetMapping("/with-details")
        public ResponseEntity<ApiResponse<Page<ProductResponse>>> findProductsWithDetails(
                        @ParameterObject ProductFilterRequest filter) {

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.PRODUCTS_FOUND,
                                                service.findProductsWithDetails(filter)));
        }

}