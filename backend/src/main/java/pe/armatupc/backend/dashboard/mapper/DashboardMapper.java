package pe.armatupc.backend.dashboard.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import pe.armatupc.backend.dashboard.dto.response.LatestProductResponse;
import pe.armatupc.backend.dashboard.dto.response.BestDealResponse;
import pe.armatupc.backend.catalog.entity.Product;
import pe.armatupc.backend.store.entity.Listing;

import java.util.List;

@Mapper(componentModel = "spring")
public interface DashboardMapper {

    @Mapping(target = "brandName", source = "brand.name")
    @Mapping(target = "categoryName", source = "category.name")
    LatestProductResponse toLatestProduct(Product product);

    List<LatestProductResponse> toLatestProducts(List<Product> products);

    @Mapping(target = "productId", source = "product.id")
    @Mapping(target = "productName", source = "product.name")
    @Mapping(target = "imageUrl", source = "product.imageUrl")
    @Mapping(target = "storeId", source = "store.id")
    @Mapping(target = "storeName", source = "store.name")
    @Mapping(target = "lastUpdated", source = "lastScrapedAt")
    @Mapping(target = "productUrl", source = "productUrl")
    BestDealResponse toBestDeal(Listing listing);

    List<BestDealResponse> toBestDeals(List<Listing> listings);

}