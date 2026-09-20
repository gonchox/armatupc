import React from "react";
import ProductCard from "./ProductCard";
import "../../styles/products/ProductsGrid.css";

function ProductsGrid({
    products = [],
    onCompare,
}) {
    if (!products.length) {
        return null;
    }

    return (
        <div className="products-grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onCompare={onCompare}
                />
            ))}
        </div>
    );
}

export default ProductsGrid;