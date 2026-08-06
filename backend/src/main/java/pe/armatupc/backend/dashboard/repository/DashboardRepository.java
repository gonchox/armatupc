package pe.armatupc.backend.dashboard.repository;

import lombok.RequiredArgsConstructor;

import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;

import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.dashboard.dto.response.RecentPriceDropResponse;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class DashboardRepository {

    private final NamedParameterJdbcTemplate jdbcTemplate;

    public List<RecentPriceDropResponse> findRecentPriceDrops() {

        String sql = """
                WITH price_changes AS (

                    SELECT

                        ph.listing_id,

                        ph.price AS current_price,

                        LAG(ph.price) OVER (
                            PARTITION BY ph.listing_id
                            ORDER BY ph.scraped_at
                        ) AS previous_price,

                        ph.scraped_at,

                        ph.currency,

                        l.product_id,

                        p.name AS product_name,

                        p.image_url,

                        l.store_id,

                        s.name AS store_name,

                        l.product_url

                    FROM price_history ph

                    JOIN listings l
                        ON l.id = ph.listing_id

                    JOIN products p
                        ON p.id = l.product_id

                    JOIN stores s
                        ON s.id = l.store_id

                ),

                latest_changes AS (

                    SELECT *

                    FROM (

                        SELECT
                            *,
                            ROW_NUMBER() OVER (
                                PARTITION BY listing_id
                                ORDER BY scraped_at DESC
                            ) rn

                        FROM price_changes

                    ) t

                    WHERE rn = 1

                )

                SELECT *

                FROM latest_changes

                WHERE previous_price IS NOT NULL
                  AND current_price < previous_price

                ORDER BY scraped_at DESC

                LIMIT 10
                """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {

            double percentage = rs.getBigDecimal("previous_price")
                    .subtract(rs.getBigDecimal("current_price"))
                    .divide(rs.getBigDecimal("previous_price"), 4, java.math.RoundingMode.HALF_UP)
                    .multiply(java.math.BigDecimal.valueOf(100))
                    .doubleValue();

            return RecentPriceDropResponse.builder()

                    .productId(rs.getLong("product_id"))

                    .productName(rs.getString("product_name"))

                    .imageUrl(rs.getString("image_url"))

                    .storeId(rs.getLong("store_id"))

                    .storeName(rs.getString("store_name"))

                    .previousPrice(rs.getBigDecimal("previous_price"))

                    .currentPrice(rs.getBigDecimal("current_price"))

                    .difference(
                            rs.getBigDecimal("previous_price")
                                    .subtract(rs.getBigDecimal("current_price")))

                    .dropPercentage(percentage)

                    .currency(
                            Currency.valueOf(
                                    rs.getString("currency")))

                    .scrapedAt(
                            rs.getTimestamp("scraped_at")
                                    .toLocalDateTime())

                    .productUrl(rs.getString("product_url"))

                    .build();

        });

    }

}