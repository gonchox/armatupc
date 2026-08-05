package pe.armatupc.backend.catalog.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.catalog.dto.request.BrandRequest;
import pe.armatupc.backend.catalog.dto.response.BrandResponse;
import pe.armatupc.backend.catalog.service.BrandService;
import pe.armatupc.backend.common.constants.ApiMessages;
import pe.armatupc.backend.common.constants.ApiRoutes;
import pe.armatupc.backend.common.dto.ApiResponse;

import java.util.List;

@Tag(name = "Brands", description = "Endpoints for brand management.")
@RestController
@RequestMapping(ApiRoutes.BRANDS)
@RequiredArgsConstructor
public class BrandController {

    private final BrandService service;

    @Operation(summary = "Create a new brand", description = "Creates a new brand in the catalog.")
    @PostMapping
    public ResponseEntity<ApiResponse<BrandResponse>> create(
            @Valid @RequestBody BrandRequest request) {

        BrandResponse response = service.create(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        ApiMessages.BRAND_CREATED,
                        response));
    }

    @Operation(summary = "Get all brands", description = "Returns all registered brands.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<BrandResponse>>> findAll() {

        List<BrandResponse> response = service.findAll();

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.BRANDS_FOUND,
                        response));
    }

    @Operation(summary = "Get brand by ID", description = "Returns a brand by its identifier.")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<BrandResponse>> findById(
            @PathVariable Long id) {

        BrandResponse response = service.findById(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.BRAND_FOUND,
                        response));
    }

    @Operation(summary = "Update brand", description = "Updates an existing brand.")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<BrandResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody BrandRequest request) {

        BrandResponse response = service.update(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.BRAND_UPDATED,
                        response));
    }

    @Operation(summary = "Delete brand", description = "Deletes a brand by its identifier.")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.BRAND_DELETED,
                        null));
    }

}