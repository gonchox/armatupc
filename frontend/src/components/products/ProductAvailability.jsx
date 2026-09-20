import React from "react";
import "../../styles/products/ProductAvailability.css";

function ProductAvailability({
    product
}) {
    const bestPrice =
        product?.bestPrice || {};

    const available =
        bestPrice?.available ??
        bestPrice?.isAvailable ??
        product?.available ??
        product?.isAvailable ??
        false;

    const units =
        bestPrice?.stock ??
        bestPrice?.quantity ??
        bestPrice?.units ??
        product?.stock ??
        product?.quantity ??
        0;

    return (
        <div className="product-availability-row">

            <div
                className={
                    `availability-status ${available
                        ? "available"
                        : "unavailable"
                    }`
                }
            >

                <span className="availability-icon">
                    {available ? "✓" : "×"}
                </span>

                <span>
                    {available
                        ? "Disponible"
                        : "No disponible"}
                </span>

            </div>


            <div className="product-stock">

                <span className="stock-icon">
                    ◇
                </span>

                <span>
                    {units} unidad(es)
                </span>

            </div>

        </div>
    );
}

export default ProductAvailability;