package pe.armatupc.backend.store.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import pe.armatupc.backend.store.entity.Listing;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import pe.armatupc.backend.common.enums.ScrapeResult;
import org.springframework.data.repository.query.Param;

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

        @Query("""
                        SELECT l
                        FROM Listing l
                        JOIN FETCH l.product
                        JOIN FETCH l.store
                        """)
        List<Listing> findAllWithProductAndStore();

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
                            WHERE l.product_id IN (:productIds)
                              AND l.active = true
                              AND l.available = true
                              AND l.scrape_result = 'SUCCESS'
                        ) ranked
                        WHERE ranked.rn = 1
                        """, nativeQuery = true)
        List<Listing> findBestPricesByProductIds(
                        @Param("productIds") List<Long> productIds);

        @Query("""
                        SELECT l
                        FROM Listing l
                        JOIN FETCH l.product p
                        JOIN FETCH l.store s
                        WHERE l.product.id IN :productIds
                          AND l.active = true
                          AND l.available = true
                          AND l.scrapeResult = :scrapeResult
                          AND NOT EXISTS (
                              SELECT l2
                              FROM Listing l2
                              WHERE l2.product.id = l.product.id
                                AND l2.active = true
                                AND l2.available = true
                                AND l2.scrapeResult = :scrapeResult
                                AND (
                                    l2.price < l.price
                                    OR (
                                        l2.price = l.price
                                        AND l2.lastScrapedAt > l.lastScrapedAt
                                    )
                                    OR (
                                        l2.price = l.price
                                        AND l2.lastScrapedAt = l.lastScrapedAt
                                        AND l2.id < l.id
                                    )
                                )
                          )
                        ORDER BY l.price ASC
                        """)
        List<Listing> findBestPricesWithProductAndStore(
                        @Param("productIds") List<Long> productIds,
                        @Param("scrapeResult") ScrapeResult scrapeResult);

        @Query("""
                        SELECT l
                        FROM Listing l
                        JOIN FETCH l.store
                        WHERE l.product.id = :productId
                        """)
        List<Listing> findByProductIdWithStore(
                        @Param("productId") Long productId);

}