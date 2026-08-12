package pe.armatupc.backend.store.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import pe.armatupc.backend.store.entity.PriceHistory;

import java.util.List;

public interface PriceHistoryRepository extends JpaRepository<PriceHistory, Long> {

    List<PriceHistory> findByListingIdOrderByScrapedAtDesc(Long listingId);

    List<PriceHistory> findByListingProductIdOrderByScrapedAtAsc(Long productId);

    List<PriceHistory> findByListingIdOrderByScrapedAtAsc(Long listingId);

}