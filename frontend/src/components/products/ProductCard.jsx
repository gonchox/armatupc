import React from "react";
import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductPrice from "./ProductPrice";
import ProductAvailability from "./ProductAvailability";
import ProductActions from "./ProductActions";

import "../../styles/products/ProductCard.css";

function ProductCard({
    product,
    onCompare
}) {
    if (!product) {
        return null;
    }

    return (
        <article className="product-card">

            {/* =========================================
                IMAGEN
            ========================================= */}

            <ProductImage
                product={product}
            />


            {/* =========================================
                CONTENIDO
            ========================================= */}

            <div className="product-card-content">

                <ProductInfo
                    product={product}
                />

                <ProductPrice
                    product={product}
                />

                <ProductAvailability
                    product={product}
                />

                <ProductActions
                    product={product}
                    onCompare={onCompare}
                />

            </div>

        </article>
    );
}

export default ProductCard;