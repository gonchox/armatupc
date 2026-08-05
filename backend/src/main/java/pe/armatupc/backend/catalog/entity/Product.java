package pe.armatupc.backend.catalog.entity;

import jakarta.persistence.*;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import pe.armatupc.backend.common.entity.BaseEntity;
import pe.armatupc.backend.common.constants.DatabaseConstants;

import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name = "products", uniqueConstraints = {
                @UniqueConstraint(columnNames = "slug")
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

        // ==========================
        // Relaciones
        // ==========================

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "brand_id", nullable = false)
        private Brand brand;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "category_id", nullable = false)
        private Category category;

        // ==========================
        // Información general
        // ==========================

        @NotBlank
        @Size(max = DatabaseConstants.NAME_LENGTH)
        @Column(nullable = false)
        private String name;

        @NotBlank
        @Size(max = DatabaseConstants.SLUG_LENGTH)
        @Column(nullable = false, unique = true)
        private String slug;

        @Size(max = DatabaseConstants.NAME_LENGTH)
        private String model;

        @Size(max = DatabaseConstants.SKU_LENGTH)
        private String sku;

        @Size(max = DatabaseConstants.URL_LENGTH)
        @Column(name = "image_url")
        private String imageUrl;

        @Column(columnDefinition = "TEXT")
        private String description;

        // ==========================
        // Especificaciones técnicas
        // ==========================

        @JdbcTypeCode(SqlTypes.JSON)
        @Column(columnDefinition = "jsonb")
        @Builder.Default
        private Map<String, Object> specifications = new HashMap<>();

        // ==========================
        // Estado
        // ==========================

        @Builder.Default
        @Column(nullable = false)
        private Boolean active = true;

}