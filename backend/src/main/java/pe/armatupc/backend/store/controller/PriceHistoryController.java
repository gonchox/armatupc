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
import pe.armatupc.backend.store.dto.request.PriceHistoryRequest;
import pe.armatupc.backend.store.dto.response.PriceHistoryResponse;
import pe.armatupc.backend.store.service.PriceHistoryService;

import java.util.List;

@Tag(name = "Price History", description = "Endpoints for price history management.")
@RestController
@RequestMapping(ApiRoutes.PRICE_HISTORY)
@RequiredArgsConstructor
public class PriceHistoryController {

    private final PriceHistoryService service;

    // =========================================================
    // CREATE
    // =========================================================

    @Operation(summary = "Create a price history entry", description = "Creates a new price history record.")
    @PostMapping
    public ResponseEntity<ApiResponse<PriceHistoryResponse>> create(
            @Valid @RequestBody PriceHistoryRequest request) {

        PriceHistoryResponse response = service.create(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        ApiMessages.PRICE_HISTORY_CREATED,
                        response));
    }

    // =========================================================
    // READ
    // =========================================================

    @Operation(summary = "Get all price history records", description = "Returns all price history records.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<PriceHistoryResponse>>> findAll() {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.PRICE_HISTORIES_FOUND,
                        service.findAll()));
    }

    @Operation(summary = "Get price history by ID", description = "Returns a price history record by its identifier.")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PriceHistoryResponse>> findById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.PRICE_HISTORY_FOUND,
                        service.findById(id)));
    }

    @Operation(summary = "Get price history by listing", description = "Returns the price history of a listing ordered by scrape date.")
    @GetMapping("/listing/{listingId}")
    public ResponseEntity<ApiResponse<List<PriceHistoryResponse>>> findByListing(
            @PathVariable Long listingId) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.PRICE_HISTORIES_FOUND,
                        service.findByListing(listingId)));
    }

    // =========================================================
    // DELETE
    // =========================================================

    @Operation(summary = "Delete price history", description = "Deletes a price history record.")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.PRICE_HISTORY_DELETED,
                        null));
    }

}