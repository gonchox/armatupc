import React from "react";
import "../../styles/products/ProductsToolbar.css";

function ProductsToolbar({
    sort = "name",
    direction = "asc",
    onSortChange,
    viewMode = "grid",
    onViewModeChange,
}) {

    const currentSort =
        sort === "createdAt"
            ? "newest"
            : direction === "desc"
                ? "name-desc"
                : "name-asc";

    return (
        <div className="products-toolbar">

            <div className="products-toolbar-actions">

                {/* =========================================
                    ORDENAR
                ========================================= */}

                <div className="products-sort">

                    <span className="products-sort-label">
                        Ordenar por:
                    </span>

                    <div className="products-sort-select-wrapper">

                        <select
                            className="products-sort-select"
                            value={currentSort}
                            onChange={(event) =>
                                onSortChange(
                                    event.target.value
                                )
                            }
                        >
                            <option value="name-asc">
                                Nombre A-Z
                            </option>

                            <option value="name-desc">
                                Nombre Z-A
                            </option>

                            <option value="newest">
                                Más recientes
                            </option>
                        </select>

                        <span className="products-sort-arrow">
                            ↓
                        </span>

                    </div>

                </div>


                {/* =========================================
                    VISTA
                ========================================= */}

                <div className="products-view-toggle">

                    <button
                        type="button"
                        className={
                            `products-view-button ${viewMode === "grid"
                                ? "active"
                                : ""
                            }`
                        }
                        onClick={() =>
                            onViewModeChange?.("grid")
                        }
                        aria-label="Vista de cuadrícula"
                    >
                        ▦
                    </button>

                    <button
                        type="button"
                        className={
                            `products-view-button ${viewMode === "list"
                                ? "active"
                                : ""
                            }`
                        }
                        onClick={() =>
                            onViewModeChange?.("list")
                        }
                        aria-label="Vista de lista"
                    >
                        ☷
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductsToolbar;