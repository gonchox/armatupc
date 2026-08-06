package pe.armatupc.backend.store.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import pe.armatupc.backend.store.entity.Listing;

import java.util.List;
import java.util.Optional;

public interface ListingRepository extends JpaRepository<Listing, Long> {

    Optional<Listing> findByProductIdAndStoreId(Long productId, Long storeId);

    List<Listing> findByProductId(Long productId);

    List<Listing> findByStoreId(Long storeId);

    boolean existsByProductIdAndStoreId(Long productId, Long storeId);

    boolean existsByProductIdAndStoreIdAndIdNot(
            Long productId,
            Long storeId,
            Long id);

    List<Listing> findByProductIdOrderByPriceAsc(Long productId);

    Optional<Listing> findFirstByProductIdAndAvailableTrueOrderByPriceAsc(Long productId);

}