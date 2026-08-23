package pe.armatupc.backend.store.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import pe.armatupc.backend.store.entity.Listing;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import pe.armatupc.backend.common.enums.ScrapeResult;

public interface ListingRepository extends JpaRepository<Listing, Long> {

    Optional<Listing> findByProductIdAndStoreId(Long productId, Long storeId);

    List<Listing> findByProductId(Long productId);

    List<Listing> findByStoreId(Long storeId);

    boolean existsByProductIdAndStoreId(Long productId, Long storeId);

    boolean existsByProductIdAndStoreIdAndIdNot(
            Long productId,
            Long storeId,
            Long id);

    List<Listing> findByProductIdOrderByPriceAsc(Long productId);

    Optional<Listing> findFirstByProductIdAndActiveTrueAndAvailableTrueAndScrapeResultOrderByPriceAsc(
            Long productId,
            ScrapeResult scrapeResult);

    @Query(value = """
            SELECT *
            FROM (
                SELECT
                    l.*,
                    ROW_NUMBER() OVER (
                        PARTITION BY l.product_id
                        ORDER BY
                            l.price ASC,
                            l.last_scraped_at DESC,
                            l.id ASC
                    ) AS rn
                FROM listings l
                WHERE l.available = true
                  AND l.active = true
            ) ranked
            WHERE ranked.rn = 1
            ORDER BY ranked.price ASC
            LIMIT 10
            """, nativeQuery = true)
    List<Listing> findBestDeals();

    List<Listing> findByProductIdAndActiveTrue(Long productId);

}