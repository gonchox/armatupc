package pe.armatupc.backend.catalog.entity;

import jakarta.persistence.*;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import pe.armatupc.backend.common.constants.DatabaseConstants;
import pe.armatupc.backend.common.entity.BaseEntity;

import java.util.Map;

@Entity
@Table(name = "products", uniqueConstraints = {
                @UniqueConstraint(columnNames = "slug"),
                @UniqueConstraint(columnNames = "sku")
}, indexes = {
                @Index(name = "idx_product_slug", columnList = "slug"),
                @Index(name = "idx_product_brand", columnList = "brand_id"),
                @Index(name = "idx_product_category", columnList = "category_id")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product extends BaseEntity {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        // ============================================
        // Relationships
        // ============================================

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "brand_id", nullable = false)
        private Brand brand;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "category_id", nullable = false)
        private Category category;

        // ============================================
        // Product Information
        // ============================================

        @NotBlank
        @Size(max = DatabaseConstants.NAME_LENGTH)
        @Column(name = "name", nullable = false)
        private String name;

        @NotBlank
        @Size(max = DatabaseConstants.SLUG_LENGTH)
        @Column(name = "slug", nullable = false, unique = true)
        private String slug;

        @Size(max = DatabaseConstants.SKU_LENGTH)
        @Column(name = "sku", nullable = false)
        private String sku;

        @Size(max = DatabaseConstants.URL_LENGTH)
        @Column(name = "image_url")
        private String imageUrl;

        @Size(max = DatabaseConstants.URL_LENGTH)
        @Column(name = "thumbnail_url")
        private String thumbnailUrl;

        @Size(max = DatabaseConstants.DESCRIPTION_LENGTH)
        @Column(name = "description", columnDefinition = "TEXT")
        private String description;

        @JdbcTypeCode(SqlTypes.JSON)
        @Column(name = "specifications", columnDefinition = "jsonb")
        private Map<String, Object> specifications;

        @Builder.Default
        @Column(name = "active", nullable = false)
        private Boolean active = true;

}