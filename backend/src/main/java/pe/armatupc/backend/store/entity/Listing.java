package pe.armatupc.backend.store.entity;

import jakarta.persistence.*;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.common.constants.DatabaseConstants;
import pe.armatupc.backend.common.entity.BaseEntity;
import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "listings", uniqueConstraints = {
                @UniqueConstraint(name = "uk_listing_product_store", columnNames = {
                                "product_id",
                                "store_id"
                })
}, indexes = {
                @Index(name = "idx_listing_product", columnList = "product_id"),
                @Index(name = "idx_listing_store", columnList = "store_id"),
                @Index(name = "idx_listing_active", columnList = "active")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Listing extends BaseEntity {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        // =========================================================
        // Relationships
        // =========================================================

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "product_id", nullable = false)
        private Product product;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "store_id", nullable = false)
        private Store store;

        // =========================================================
        // Store Information
        // =========================================================

        @NotBlank
        @Size(max = DatabaseConstants.URL_LENGTH)
        @Column(name = "product_url", nullable = false)
        private String productUrl;

        @Size(max = DatabaseConstants.URL_LENGTH)
        @Column(name = "affiliate_url")
        private String affiliateUrl;

        @Size(max = DatabaseConstants.SKU_LENGTH)
        @Column(name = "store_sku")
        private String storeSku;

        // =========================================================
        // Pricing
        // =========================================================

        @NotNull
        @Column(name = "price", nullable = false, precision = DatabaseConstants.PRICE_PRECISION, scale = DatabaseConstants.PRICE_SCALE)
        private BigDecimal price;

        @NotNull
        @Enumerated(EnumType.STRING)
        @Column(name = "currency", nullable = false)
        private Currency currency;

        // =========================================================
        // Availability
        // =========================================================

        @Column(name = "stock")
        private Integer stock;

        @Builder.Default
        @Column(name = "available", nullable = false)
        private Boolean available = true;

        // =========================================================
        // Scraping
        // =========================================================

        @NotNull
        @Column(name = "last_scraped_at")
        private LocalDateTime lastScrapedAt;

        @Enumerated(EnumType.STRING)
        @Column(name = "scrape_result")
        private ScrapeResult scrapeResult;

        @Builder.Default
        @Column(name = "active", nullable = false)
        private Boolean active = true;

}