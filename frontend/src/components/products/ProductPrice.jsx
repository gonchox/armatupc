import React from "react";
import "../../styles/products/ProductPrice.css";

function ProductPrice({
    product
}) {
    const bestPrice =
        product?.bestPrice;

    const rawPrice =
        bestPrice?.price ??
        bestPrice?.amount ??
        bestPrice?.unitPrice ??
        bestPrice?.salePrice ??
        null;

    const price =
        rawPrice !== null &&
            rawPrice !== undefined &&
            !Number.isNaN(Number(rawPrice))
            ? Number(rawPrice)
            : null;

    return (
        <div className="product-price">

            <span className="product-price-label">
                Desde
            </span>

            {price !== null ? (

                <span className="product-price-value">
                    S/ {price.toLocaleString(
                        "es-PE",
                        {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        }
                    )}
                </span>

            ) : (

                <span className="product-price-unavailable">
                    No disponible
                </span>

            )}

        </div>
    );
}

export default ProductPrice;