@Entity
@Table(name = "price_history", indexes = {
        @Index(name = "idx_price_history_listing", columnList = "listing_id"),
        @Index(name = "idx_price_history_scraped_at", columnList = "scraped_at")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PriceHistory extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ============================================
    // Relationships
    // ============================================

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "listing_id", nullable = false)
    private Listing listing;

    // ============================================
    // Price Snapshot
    // ============================================

    @NotNull
    @Column(nullable = false, precision = DatabaseConstants.PRICE_PRECISION, scale = DatabaseConstants.PRICE_SCALE)
    private BigDecimal price;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Currency currency;

    private Integer stock;

    @NotNull
    @Column(nullable = false)
    private Boolean available;

    @NotNull
    @Column(name = "scraped_at", nullable = false)
    private LocalDateTime scrapedAt;

}