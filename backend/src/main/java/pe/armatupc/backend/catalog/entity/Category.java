package pe.armatupc.backend.catalog.entity;

import jakarta.persistence.*;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.common.entity.BaseEntity;
import pe.armatupc.backend.common.constants.DatabaseConstants;

@Entity
@Table(name = "categories", uniqueConstraints = {
                @UniqueConstraint(columnNames = "name"),
                @UniqueConstraint(columnNames = "slug")
}, indexes = {
                @Index(name = "idx_category_name", columnList = "name"),
                @Index(name = "idx_category_slug", columnList = "slug")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Category extends BaseEntity {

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

        @Column(nullable = false)
        @Builder.Default
        private Boolean active = true;

}