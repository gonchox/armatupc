import React from "react";
import "../../styles/products/ProductInfo.css";

function ProductInfo({
    product
}) {
    const category =
        product?.categoryName ||
        product?.category ||
        "Componente";

    const name =
        product?.name ||
        "Producto";

    const brand =
        product?.brandName ||
        product?.brand ||
        "";

    const sku =
        product?.sku ||
        product?.code ||
        "";

    return (
        <div className="product-info">

            <span className="product-category">
                {category}
            </span>

            <h3 className="product-name">
                {name}
            </h3>

            {brand && (
                <div className="product-brand">
                    {brand}
                </div>
            )}

            {sku && (
                <div className="product-sku">
                    SKU: {sku}
                </div>
            )}

        </div>
    );
}

export default ProductInfo;