import React from "react";
import "../../styles/products/ProductsSkeleton.css";

function ProductsSkeleton({ count = 3 }) {
    return (
        <div className="products-skeleton-grid">
            {Array.from({ length: count }, (_, index) => (
                <div className="product-skeleton-card" key={index}>
                    <div className="product-skeleton-image"></div>

                    <div className="product-skeleton-content">
                        <div className="product-skeleton-category"></div>
                        <div className="product-skeleton-name"></div>
                        <div className="product-skeleton-name product-skeleton-name-short"></div>
                        <div className="product-skeleton-brand"></div>

                        <div className="product-skeleton-price"></div>

                        <div className="product-skeleton-button"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductsSkeleton;