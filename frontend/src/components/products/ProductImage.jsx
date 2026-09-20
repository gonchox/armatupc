import React, { useState } from "react";
import "../../styles/products/ProductImage.css";

function ProductImage({
    product
}) {
    const [imageError, setImageError] = useState(false);

    const imageUrl =
        product?.imageUrl ||
        product?.image ||
        null;

    return (
        <div className="product-image-container">

            <div className="product-image-glow" />

            {imageUrl && !imageError ? (

                <img
                    src={imageUrl}
                    alt={product?.name || "Producto"}
                    className="product-image"
                    onError={() => setImageError(true)}
                />

            ) : (

                <div className="product-image-placeholder">
                    Sin imagen
                </div>

            )}

        </div>
    );
}

export default ProductImage;