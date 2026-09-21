import React, { useState } from "react";
import "../../styles/products/ProductsToolbar.css";

function ProductsToolbar({
    sort = "name",
    direction = "asc",
    onSortChange,
    viewMode = "grid",
    onViewModeChange,
}) {

    const [sortOpen, setSortOpen] = useState(false);


    // =========================================================
    // OPCIÓN ACTUAL
    // =========================================================

    const currentSort =
        sort === "createdAt"
            ? "newest"
            : direction === "desc"
                ? "name-desc"
                : "name-asc";


    const sortLabels = {
        "name-asc": "Nombre A-Z",
        "name-desc": "Nombre Z-A",
        "newest": "Más recientes"
    };


    // =========================================================
    // CAMBIAR ORDEN
    // =========================================================

    const handleSortChange = (value) => {

        onSortChange(value);

        setSortOpen(false);
    };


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


                    <div className="products-sort-dropdown">


                        {/* =====================================
                            TRIGGER
                        ===================================== */}

                        <button
                            type="button"
                            className={
                                `products-sort-trigger ${sortOpen ? "open" : ""
                                }`
                            }
                            onClick={() =>
                                setSortOpen(
                                    previous => !previous
                                )
                            }
                            aria-haspopup="listbox"
                            aria-expanded={sortOpen}
                        >

                            <span>
                                {sortLabels[currentSort]}
                            </span>


                            <svg
                                className="products-sort-chevron"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>

                        </button>


                        {/* =====================================
                            MENU
                        ===================================== */}

                        {sortOpen && (

                            <div
                                className="products-sort-menu"
                                role="listbox"
                            >


                                {/* ==============================
                                    NOMBRE A-Z
                                ============================== */}

                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={
                                        currentSort === "name-asc"
                                    }
                                    className={
                                        currentSort === "name-asc"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        handleSortChange(
                                            "name-asc"
                                        )
                                    }
                                >

                                    <span>
                                        Nombre A-Z
                                    </span>


                                    {currentSort === "name-asc" && (

                                        <svg
                                            width="15"
                                            height="15"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="m5 12 4 4L19 6" />
                                        </svg>

                                    )}

                                </button>


                                {/* ==============================
                                    NOMBRE Z-A
                                ============================== */}

                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={
                                        currentSort === "name-desc"
                                    }
                                    className={
                                        currentSort === "name-desc"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        handleSortChange(
                                            "name-desc"
                                        )
                                    }
                                >

                                    <span>
                                        Nombre Z-A
                                    </span>


                                    {currentSort === "name-desc" && (

                                        <svg
                                            width="15"
                                            height="15"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="m5 12 4 4L19 6" />
                                        </svg>

                                    )}

                                </button>


                                {/* ==============================
                                    MÁS RECIENTES
                                ============================== */}

                                <button
                                    type="button"
                                    role="option"
                                    aria-selected={
                                        currentSort === "newest"
                                    }
                                    className={
                                        currentSort === "newest"
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        handleSortChange(
                                            "newest"
                                        )
                                    }
                                >

                                    <span>
                                        Más recientes
                                    </span>


                                    {currentSort === "newest" && (

                                        <svg
                                            width="15"
                                            height="15"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="m5 12 4 4L19 6" />
                                        </svg>

                                    )}

                                </button>


                            </div>

                        )}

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

                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect
                                x="3"
                                y="3"
                                width="7"
                                height="7"
                                rx="1"
                            />
                            <rect
                                x="14"
                                y="3"
                                width="7"
                                height="7"
                                rx="1"
                            />
                            <rect
                                x="3"
                                y="14"
                                width="7"
                                height="7"
                                rx="1"
                            />
                            <rect
                                x="14"
                                y="14"
                                width="7"
                                height="7"
                                rx="1"
                            />
                        </svg>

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

                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line
                                x1="8"
                                y1="6"
                                x2="21"
                                y2="6"
                            />
                            <line
                                x1="8"
                                y1="12"
                                x2="21"
                                y2="12"
                            />
                            <line
                                x1="8"
                                y1="18"
                                x2="21"
                                y2="18"
                            />

                            <line
                                x1="3"
                                y1="6"
                                x2="3.01"
                                y2="6"
                            />
                            <line
                                x1="3"
                                y1="12"
                                x2="3.01"
                                y2="12"
                            />
                            <line
                                x1="3"
                                y1="18"
                                x2="3.01"
                                y2="18"
                            />
                        </svg>

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ProductsToolbar;