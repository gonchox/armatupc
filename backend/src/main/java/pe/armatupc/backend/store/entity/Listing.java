package pe.armatupc.backend.store.entity;

import jakarta.persistence.*;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import lombok.*;

import org.hibernate.annotations.DynamicUpdate;

import pe.armatupc.backend.common.entity.BaseEntity;
import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.common.constants.DatabaseConstants;
import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "listings", uniqueConstraints = {
                @UniqueConstraint(columnNames = {
                                "product_id",
                                "store_id"
                })
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@DynamicUpdate
public class Listing extends BaseEntity {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        // ===========================================
        // Relaciones
        // ===========================================

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "product_id", nullable = false)
        private Product product;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "store_id", nullable = false)
        private Store store;

        // ===========================================
        // Información de la tienda
        // ===========================================

        @NotNull
        @Column(nullable = false, columnDefinition = "TEXT")
        private String url;

        @Size(max = DatabaseConstants.NAME_LENGTH)
        private String title;

        @Size(max = DatabaseConstants.SKU_LENGTH)
        @Column(name = "store_sku")
        private String storeSku;

        // ===========================================
        // Precio
        // ===========================================

        @NotNull
        @Column(nullable = false, precision = 10, scale = 2)
        private BigDecimal price;

        @Enumerated(EnumType.STRING)
        @Column(nullable = false, length = 3)
        @Builder.Default
        private Currency currency = Currency.PEN;

        // ===========================================
        // Disponibilidad
        // ===========================================

        private Integer stock;

        @Builder.Default
        @Column(nullable = false)
        private Boolean available = true;

        @Builder.Default
        @Column(nullable = false)
        private Boolean active = true;

        // ===========================================
        // Afiliados
        // ===========================================

        @Column(name = "affiliate_url", columnDefinition = "TEXT")
        private String affiliateUrl;

        // ===========================================
        // Scraping
        // ===========================================

        @Column(name = "last_scraped_at")
        private LocalDateTime lastScrapedAt;

        @Enumerated(EnumType.STRING)
        @Column(name = "last_scrape_result")
        private ScrapeResult lastScrapeResult;

        @Column(name = "last_scrape_message", columnDefinition = "TEXT")
        private String lastScrapeMessage;

}