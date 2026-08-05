package pe.armatupc.backend.store.entity;

import jakarta.persistence.*;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.*;

import pe.armatupc.backend.common.entity.BaseEntity;

@Entity
@Table(name = "stores", uniqueConstraints = {
                @UniqueConstraint(columnNames = "name"),
                @UniqueConstraint(columnNames = "slug")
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
        @Size(max = 100)
        @Column(nullable = false, unique = true)
        private String name;

        @NotBlank
        @Size(max = 100)
        @Column(nullable = false, unique = true)
        private String slug;

        @Size(max = 500)
        @Column(name = "logo_url")
        private String logoUrl;

        @Size(max = 500)
        private String website;

        @Column(nullable = false)
        @Builder.Default
        private Boolean active = true;

}