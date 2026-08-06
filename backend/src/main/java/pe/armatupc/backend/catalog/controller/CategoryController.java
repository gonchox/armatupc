package pe.armatupc.backend.catalog.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.catalog.dto.request.CategoryRequest;
import pe.armatupc.backend.catalog.dto.response.CategoryResponse;
import pe.armatupc.backend.catalog.service.CategoryService;
import pe.armatupc.backend.common.constants.ApiMessages;
import pe.armatupc.backend.common.constants.ApiRoutes;
import pe.armatupc.backend.common.dto.ApiResponse;

import java.util.List;

@Tag(name = "Categories", description = "Endpoints for category management.")
@RestController
@RequestMapping(ApiRoutes.CATEGORIES)
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService service;

    @Operation(summary = "Create a new category", description = "Creates a new category in the catalog.")
    @PostMapping
    public ResponseEntity<ApiResponse<CategoryResponse>> create(
            @Valid @RequestBody CategoryRequest request) {

        CategoryResponse response = service.create(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        ApiMessages.CATEGORY_CREATED,
                        response));
    }

    @Operation(summary = "Get all categories", description = "Returns all registered categories.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> findAll() {

        List<CategoryResponse> response = service.findAll();

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.CATEGORIES_FOUND,
                        response));
    }

    @Operation(summary = "Get category by ID", description = "Returns a category by its identifier.")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CategoryResponse>> findById(
            @PathVariable Long id) {

        CategoryResponse response = service.findById(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.CATEGORY_FOUND,
                        response));
    }

    @Operation(summary = "Update category", description = "Updates an existing category.")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CategoryResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody CategoryRequest request) {

        CategoryResponse response = service.update(id, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.CATEGORY_UPDATED,
                        response));
    }

    @Operation(summary = "Delete category", description = "Deletes a category by its identifier.")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                ApiResponse.success(
                        ApiMessages.CATEGORY_DELETED,
                        null));
    }
}
