package pe.armatupc.backend.catalog.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.common.constants.DatabaseConstants;
import pe.armatupc.backend.common.entity.BaseEntity;

@Entity
@Table(name = "brands", uniqueConstraints = {
                @UniqueConstraint(columnNames = "name"),
                @UniqueConstraint(columnNames = "slug")
}, indexes = {
                @Index(name = "idx_brand_name", columnList = "name"),
                @Index(name = "idx_brand_slug", columnList = "slug")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Brand extends BaseEntity {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @NotBlank
        @Size(max = DatabaseConstants.NAME_LENGTH)
        @Column(name = "name", nullable = false)
        private String name;

        @NotBlank
        @Size(max = DatabaseConstants.SLUG_LENGTH)
        @Column(name = "slug", nullable = false)
        private String slug;

        @Size(max = DatabaseConstants.URL_LENGTH)
        @Column(name = "logo_url")
        private String logoUrl;

        @Size(max = DatabaseConstants.URL_LENGTH)
        @Column(name = "website")
        private String website;

        @Builder.Default
        @Column(name = "active", nullable = false)
        private Boolean active = true;
}