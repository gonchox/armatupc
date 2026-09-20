import React from "react";
import "../../styles/products/ProductsSearch.css";

function ProductsSearch({
    searchInput,
    setSearchInput,
    onSearch,
    onClear,
}) {
    const handleChange = (event) => {
        setSearchInput(event.target.value);
    };

    return (
        <form
            className="products-search"
            onSubmit={onSearch}
        >
            <div className="products-search-field">

                <span
                    className="products-search-icon"
                    aria-hidden="true"
                >
                    ⌕
                </span>

                <input
                    type="text"
                    value={searchInput}
                    onChange={handleChange}
                    placeholder="Buscar por producto, marca, categoría o SKU..."
                    aria-label="Buscar productos"
                />

                {searchInput && (
                    <button
                        type="button"
                        className="products-search-clear"
                        onClick={onClear}
                        aria-label="Limpiar búsqueda"
                    >
                        ×
                    </button>
                )}

            </div>

            <button
                type="submit"
                className="products-search-button"
            >
                Buscar
            </button>
        </form>
    );
}

export default ProductsSearch;