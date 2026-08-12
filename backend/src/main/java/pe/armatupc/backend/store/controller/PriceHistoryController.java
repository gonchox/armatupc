package pe.armatupc.backend.store.controller;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.armatupc.backend.store.dto.PriceHistoryDTO;
import pe.armatupc.backend.store.service.PriceHistoryService;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class PriceHistoryController {

    private final PriceHistoryService priceHistoryService;

    @GetMapping("/{slug}/price-history")
    public ResponseEntity<List<PriceHistoryDTO>> getPriceHistory(
            @PathVariable String slug) {

        return ResponseEntity.ok(
                priceHistoryService.getHistoryByProductSlug(slug));
    }
}