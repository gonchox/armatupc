import "../../styles/productSelector/ProductSelectorToolbar.css";

// =========================================================
// PRODUCT SELECTOR TOOLBAR
// =========================================================

function ProductSelectorToolbar({
    loading,
    componentName,
    search,
    onSearchChange,
    onSearch
}) {

    return (

        <section
            className="selector-toolbar"
        >

            {/* =================================================
                SEARCH
            ================================================= */}

            <form
                className="selector-search"
                onSubmit={onSearch}
            >

                <svg
                    className="selector-search-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <circle
                        cx="11"
                        cy="11"
                        r="7"
                        stroke="currentColor"
                        strokeWidth="2"
                    />

                    <path
                        d="m20 20-4-4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                </svg>


                <input
                    type="text"
                    placeholder={
                        `Buscar ${componentName.toLowerCase()} por nombre, marca, socket...`
                    }
                    value={search}
                    onChange={onSearchChange}
                    disabled={loading}
                />


                {search && (
                    <button
                        type="button"
                        className="selector-search-clear"
                        onClick={() =>
                            onSearchChange({
                                target: {
                                    value: ""
                                }
                            })
                        }
                        aria-label="Limpiar búsqueda"
                    >
                        ×
                    </button>
                )}


                <button
                    type="submit"
                    className="selector-search-submit"
                    aria-label="Buscar"
                    disabled={loading}
                >

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="m5 12 4 4L19 6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                </button>

            </form>


            {/* =================================================
                FILTERS
            ================================================= */}

            <div className="selector-filters">

                <button
                    type="button"
                    className="selector-filter-button"
                >
                    <span>
                        Marca
                    </span>

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>


                <button
                    type="button"
                    className="selector-filter-button"
                >
                    <span>
                        Socket
                    </span>

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>


                <button
                    type="button"
                    className="selector-filter-button"
                >
                    <span>
                        Núcleos
                    </span>

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>


                <button
                    type="button"
                    className="selector-filter-button"
                >
                    <span>
                        Precio
                    </span>

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>

            </div>


            {/* =================================================
                FILTER ACTION
            ================================================= */}

            <button
                type="button"
                className="selector-clear-filters"
                onClick={() =>
                    onSearchChange({
                        target: {
                            value: ""
                        }
                    })
                }
            >

                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M3 12a9 9 0 0 1 15.4-6.3L21 8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    <path
                        d="M21 3v5h-5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    <path
                        d="M21 12a9 9 0 0 1-15.4 6.3L3 16"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    <path
                        d="M3 21v-5h5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>

                <span>
                    Limpiar filtros
                </span>

            </button>


            {/* =================================================
                VIEW SWITCHER
            ================================================= */}

            <div className="selector-view-switcher">

                <button
                    type="button"
                    className="selector-view-button active"
                >

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <rect
                            x="4"
                            y="4"
                            width="16"
                            height="16"
                            rx="2"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        />

                        <path
                            d="M4 9h16M4 14h16M9 4v16"
                            stroke="currentColor"
                            strokeWidth="1.6"
                        />
                    </svg>

                    <span>
                        Tabla
                    </span>

                </button>


                <button
                    type="button"
                    className="selector-view-button"
                >

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                    >
                        <rect
                            x="4"
                            y="4"
                            width="6"
                            height="6"
                            rx="1"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        />

                        <rect
                            x="14"
                            y="4"
                            width="6"
                            height="6"
                            rx="1"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        />

                        <rect
                            x="4"
                            y="14"
                            width="6"
                            height="6"
                            rx="1"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        />

                        <rect
                            x="14"
                            y="14"
                            width="6"
                            height="6"
                            rx="1"
                            stroke="currentColor"
                            strokeWidth="1.8"
                        />
                    </svg>

                    <span>
                        Tarjetas
                    </span>

                </button>

            </div>

        </section>

    );

}


export default ProductSelectorToolbar;