import React from "react";
import "../../styles/products/ProductsEmpty.css";

function ProductEmpty({
    searchQuery = "",
    onClearFilters,
}) {
    const hasSearch = Boolean(searchQuery?.trim());

    return (
        <div className="products-empty">
            <div className="products-empty-icon" aria-hidden="true">
                <span>⌕</span>
            </div>

            <h2 className="products-empty-title">
                No encontramos productos
            </h2>

            <p className="products-empty-message">
                {hasSearch
                    ? `No encontramos productos que coincidan con "${searchQuery}".`
                    : "No hay productos que coincidan con los filtros seleccionados."}
            </p>

            {onClearFilters && (
                <button
                    type="button"
                    className="products-empty-button"
                    onClick={onClearFilters}
                >
                    Limpiar filtros
                </button>
            )}
        </div>
    );
}

export default ProductEmpty;