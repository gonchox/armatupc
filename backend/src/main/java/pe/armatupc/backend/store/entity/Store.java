package pe.armatupc.backend.store.entity;

import jakarta.persistence.*;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.common.entity.BaseEntity;
import pe.armatupc.backend.common.constants.DatabaseConstants;

@Entity
@Table(name = "stores", uniqueConstraints = {
                @UniqueConstraint(name = "uk_store_name", columnNames = "name"),
                @UniqueConstraint(name = "uk_store_slug", columnNames = "slug")
}, indexes = {
                @Index(name = "idx_store_name", columnList = "name"),
                @Index(name = "idx_store_slug", columnList = "slug")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Store extends BaseEntity {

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

        @Column(name = "active", nullable = false)
        @Builder.Default
        private Boolean active = true;

}