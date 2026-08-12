package pe.armatupc.backend.catalog.controller;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.catalog.dto.ProductComparisonResponseDTO;
import pe.armatupc.backend.catalog.service.ProductComparisonService;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductComparisonController {

    private final ProductComparisonService productComparisonService;

    @GetMapping("/{slug}/comparison")
    public ResponseEntity<ProductComparisonResponseDTO> compareProduct(
            @PathVariable String slug) {

        return ResponseEntity.ok(
                productComparisonService.compareBySlug(slug));
    }
}