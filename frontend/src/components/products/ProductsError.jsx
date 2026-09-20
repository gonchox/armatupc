import React from "react";
import "../../styles/products/ProductsError.css";

function ProductsError({ message, onRetry }) {
    return (
        <div className="products-error">
            <div className="products-error-icon" aria-hidden="true">
                !
            </div>

            <h2 className="products-error-title">
                No pudimos cargar los productos
            </h2>

            <p className="products-error-message">
                {message || "Ocurrió un error al cargar los productos. Inténtalo nuevamente."}
            </p>

            {onRetry && (
                <button
                    type="button"
                    className="products-error-button"
                    onClick={onRetry}
                >
                    Intentar nuevamente
                </button>
            )}
        </div>
    );
}

export default ProductsError;