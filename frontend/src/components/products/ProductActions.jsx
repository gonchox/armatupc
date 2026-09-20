import React from "react";
import "../../styles/products/ProductActions.css";

function ProductActions({
    product,
    onCompare
}) {
    const slug =
        product?.slug ||
        product?.id;

    return (
        <div className="product-actions">

            <button
                type="button"
                className="compare-button"
                onClick={() => onCompare?.(slug)}
            >
                <span>
                    Comparar precios
                </span>

                <span className="compare-arrow">
                    →
                </span>
            </button>

        </div>
    );
}

export default ProductActions;