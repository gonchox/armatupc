package pe.armatupc.backend.catalog.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.catalog.dto.ProductComparisonResponseDTO;
import pe.armatupc.backend.catalog.service.ProductComparisonService;

@Tag(name = "Product Comparison", description = "Endpoints for comparing product prices between stores.")
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductComparisonController {

    private final ProductComparisonService productComparisonService;

    @Operation(summary = "Compare product prices", description = "Returns the prices, stock and availability of a product across all active stores.")
    @GetMapping("/{slug}/comparison")
    public ResponseEntity<ProductComparisonResponseDTO> compareProduct(
            @PathVariable String slug) {

        return ResponseEntity.ok(
                productComparisonService.compareBySlug(slug));
    }
}