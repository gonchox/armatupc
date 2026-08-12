package pe.armatupc.backend.catalog.service;

import pe.armatupc.backend.catalog.dto.ProductComparisonResponseDTO;

public interface ProductComparisonService {

    ProductComparisonResponseDTO compareBySlug(String slug);

}