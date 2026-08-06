package pe.armatupc.backend.store.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.store.dto.request.StoreRequest;
import pe.armatupc.backend.store.dto.response.StoreResponse;
import pe.armatupc.backend.store.service.StoreService;
import pe.armatupc.backend.common.constants.ApiMessages;
import pe.armatupc.backend.common.constants.ApiRoutes;
import pe.armatupc.backend.common.dto.ApiResponse;

import java.util.List;

@Tag(name = "Stores", description = "Endpoints for store management.")
@RestController
@RequestMapping(ApiRoutes.STORES)
@RequiredArgsConstructor
public class StoreController {

        private final StoreService service;

        @Operation(summary = "Create a new store", description = "Creates a new store")
        @PostMapping
        public ResponseEntity<ApiResponse<StoreResponse>> create(
                        @Valid @RequestBody StoreRequest request) {

                StoreResponse response = service.create(request);

                return ResponseEntity.status(HttpStatus.CREATED)
                                .body(ApiResponse.success(
                                                ApiMessages.STORE_CREATED,
                                                response));
        }

        @Operation(summary = "Get all stores", description = "Returns all registered stores.")
        @GetMapping
        public ResponseEntity<ApiResponse<List<StoreResponse>>> findAll() {

                List<StoreResponse> response = service.findAll();

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.STORES_FOUND,
                                                response));
        }

        @Operation(summary = "Get store by ID", description = "Returns a store by its identifier.")
        @GetMapping("/{id}")
        public ResponseEntity<ApiResponse<StoreResponse>> findById(
                        @PathVariable Long id) {

                StoreResponse response = service.findById(id);

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.STORE_FOUND,
                                                response));
        }

        @Operation(summary = "Update store", description = "Updates an existing store.")
        @PutMapping("/{id}")
        public ResponseEntity<ApiResponse<StoreResponse>> update(
                        @PathVariable Long id,
                        @Valid @RequestBody StoreRequest request) {

                StoreResponse response = service.update(id, request);

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.STORE_UPDATED,
                                                response));
        }

        @Operation(summary = "Delete store", description = "Deletes a store by its identifier.")
        @DeleteMapping("/{id}")
        public ResponseEntity<ApiResponse<Void>> delete(
                        @PathVariable Long id) {

                service.delete(id);

                return ResponseEntity.ok(
                                ApiResponse.success(
                                                ApiMessages.STORE_DELETED,
                                                null));
        }

}