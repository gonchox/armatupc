package pe.armatupc.backend.store.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.common.constants.ApiMessages;
import pe.armatupc.backend.common.constants.ApiRoutes;
import pe.armatupc.backend.common.dto.ApiResponse;
import pe.armatupc.backend.store.dto.request.ListingRequest;
import pe.armatupc.backend.store.dto.response.ListingResponse;
import pe.armatupc.backend.store.service.ListingService;

import java.util.List;

@Tag(name = "Listings", description = "Endpoints for listing management.")
@RestController
@RequestMapping(ApiRoutes.LISTINGS)
@RequiredArgsConstructor
public class ListingController {

    private final ListingService service;

    // =========================================================
    // CREATE
    // =========================================================

    @Operation(summary = "Create a new listing", description = "Creates a new listing.")
    @PostMapping
    public ResponseEntity<ApiResponse<ListingResponse>> create(
            @Valid @RequestBody ListingRequest request) {

        ListingResponse response = service.create(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        ApiMessages.LISTING_CREATED,
                        response));
    }

    // =========================================================
    // READ
    // =========================================================

    @Operation(summary = "Get all listings", description = "Returns all registered listings.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<ListingResponse>>> findAll() {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.LISTINGS_FOUND,
                        service.findAll()));
    }

    @Operation(summary = "Get listing by ID", description = "Returns a listing by its identifier.")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ListingResponse>> findById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.LISTING_FOUND,
                        service.findById(id)));
    }

    // =========================================================
    // UPDATE
    // =========================================================

    @Operation(summary = "Update listing", description = "Updates an existing listing.")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ListingResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody ListingRequest request) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.LISTING_UPDATED,
                        service.update(id, request)));
    }

    // =========================================================
    // DELETE
    // =========================================================

    @Operation(summary = "Delete listing", description = "Deletes a listing by its identifier.")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.LISTING_DELETED,
                        null));
    }

}