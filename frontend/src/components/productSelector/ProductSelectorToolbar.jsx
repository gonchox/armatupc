import {
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import "../../styles/productSelector/ProductSelectorToolbar.css";

// =========================================================
// PRODUCT SELECTOR TOOLBAR
// =========================================================

function ProductSelectorToolbar({
    loading,
    componentName,
    filters = [],
    products = [],
    search,
    onSearchChange,
    onSearch,
    selectedFilters = {},
    onFiltersChange,
    onClearFilters
}) {

    const [openFilter, setOpenFilter] =
        useState(null);

    const toolbarRef =
        useRef(null);


    // =====================================================
    // CERRAR DROPDOWN AL HACER CLICK AFUERA
    // =====================================================

    useEffect(() => {

        const handleClickOutside =
            (event) => {

                if (
                    toolbarRef.current &&
                    !toolbarRef.current.contains(
                        event.target
                    )
                ) {

                    setOpenFilter(null);

                }

            };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);


    // =====================================================
    // OBTENER VALOR DE SPECIFICATIONS
    // =====================================================

    const getProductValue =
        (product, key) => {

            if (
                key === "price"
            ) {

                return (
                    product?.bestPrice?.price ??
                    product?.price ??
                    null
                );

            }

            return (
                product?.specifications?.[key] ??
                product?.[key] ??
                null
            );

        };


    // =====================================================
    // NORMALIZAR VALOR
    // =====================================================

    const normalizeValue =
        (value) => {

            if (
                value === null ||
                value === undefined
            ) {

                return "";

            }

            if (
                typeof value === "object"
            ) {

                return JSON.stringify(
                    value
                );

            }

            return String(
                value
            ).trim();

        };


    // =====================================================
    // OPCIONES DE FILTROS
    // =====================================================

    const filterOptions =
        useMemo(() => {

            const result = {};

            filters.forEach(
                (filter) => {

                    if (
                        filter.key === "price"
                    ) {

                        const prices =
                            products
                                .map(
                                    product =>
                                        Number(
                                            getProductValue(
                                                product,
                                                "price"
                                            )
                                        )
                                )
                                .filter(
                                    price =>
                                        Number.isFinite(
                                            price
                                        ) &&
                                        price >= 0
                                );

                        if (
                            prices.length === 0
                        ) {

                            result[filter.key] =
                                [];

                            return;

                        }

                        const min =
                            Math.min(
                                ...prices
                            );

                        const max =
                            Math.max(
                                ...prices
                            );

                        const range =
                            max - min;

                        if (
                            range <= 0
                        ) {

                            result[filter.key] = [
                                {
                                    key: "all",
                                    label:
                                        `S/ ${min.toFixed(2)}`,
                                    min,
                                    max
                                }
                            ];

                            return;

                        }

                        const step =
                            range / 4;

                        result[filter.key] = [

                            {
                                key: "range-1",
                                label:
                                    `S/ ${min.toFixed(0)} – S/ ${(min + step).toFixed(0)}`,
                                min,
                                max:
                                    min + step
                            },

                            {
                                key: "range-2",
                                label:
                                    `S/ ${(min + step).toFixed(0)} – S/ ${(min + step * 2).toFixed(0)}`,
                                min:
                                    min + step,
                                max:
                                    min + step * 2
                            },

                            {
                                key: "range-3",
                                label:
                                    `S/ ${(min + step * 2).toFixed(0)} – S/ ${(min + step * 3).toFixed(0)}`,
                                min:
                                    min + step * 2,
                                max:
                                    min + step * 3
                            },

                            {
                                key: "range-4",
                                label:
                                    `Más de S/ ${(min + step * 3).toFixed(0)}`,
                                min:
                                    min + step * 3,
                                max:
                                    Infinity
                            }

                        ];

                        return;

                    }


                    const values =
                        products
                            .map(
                                product =>
                                    normalizeValue(
                                        getProductValue(
                                            product,
                                            filter.key
                                        )
                                    )
                            )
                            .filter(
                                value =>
                                    value !== ""
                            );


                    const uniqueValues =
                        [
                            ...new Set(
                                values
                            )
                        ];


                    result[filter.key] =
                        uniqueValues
                            .sort(
                                (
                                    a,
                                    b
                                ) =>
                                    a.localeCompare(
                                        b,
                                        "es",
                                        {
                                            numeric: true,
                                            sensitivity: "base"
                                        }
                                    )
                            )
                            .map(
                                value => ({
                                    key: value,
                                    label: value
                                })
                            );

                }
            );

            return result;

        }, [
            filters,
            products
        ]);


    // =====================================================
    // CAMBIAR FILTRO
    // =====================================================

    const toggleFilter =
        (
            filterKey,
            option
        ) => {

            const current =
                selectedFilters[
                filterKey
                ] || [];


            const exists =
                current.some(
                    value =>
                        value === option.key
                );


            const next =
                exists
                    ? current.filter(
                        value =>
                            value !== option.key
                    )
                    : [
                        ...current,
                        option.key
                    ];


            const nextFilters = {
                ...selectedFilters
            };


            if (
                next.length === 0
            ) {

                delete nextFilters[
                    filterKey
                ];

            } else {

                nextFilters[
                    filterKey
                ] = next;

            }


            onFiltersChange(
                nextFilters
            );

        };


    // =====================================================
    // FILTRO ACTIVO
    // =====================================================

    const hasActiveFilter =
        (filterKey) =>
            (
                selectedFilters[
                filterKey
                ] || []
            ).length > 0;


    // =====================================================
    // TEXTO DEL FILTRO
    // =====================================================

    const getFilterButtonLabel =
        (filter) => {

            const selected =
                selectedFilters[
                filter.key
                ] || [];


            if (
                selected.length === 0
            ) {

                return filter.label;

            }


            if (
                selected.length === 1
            ) {

                const option =
                    (
                        filterOptions[
                        filter.key
                        ] || []
                    ).find(
                        item =>
                            item.key ===
                            selected[0]
                    );


                return option?.label ||
                    filter.label;

            }


            return `${filter.label} (${selected.length})`;

        };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <section
            className="selector-toolbar"
            ref={toolbarRef}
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


                {/* BOTÓN AZUL DE CHECK */}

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

                {filters.map(
                    (filter) => {

                        const options =
                            filterOptions[
                            filter.key
                            ] || [];

                        const isOpen =
                            openFilter ===
                            filter.key;

                        const isActive =
                            hasActiveFilter(
                                filter.key
                            );


                        return (

                            <div
                                key={filter.key}
                                className="selector-filter-wrapper"
                            >

                                <button
                                    type="button"
                                    className={
                                        `selector-filter-button ${isActive
                                            ? "active"
                                            : ""
                                        }`
                                    }
                                    onClick={() =>
                                        setOpenFilter(
                                            isOpen
                                                ? null
                                                : filter.key
                                        )
                                    }
                                >

                                    <span>
                                        {
                                            getFilterButtonLabel(
                                                filter
                                            )
                                        }
                                    </span>

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                        className={
                                            isOpen
                                                ? "open"
                                                : ""
                                        }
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


                                {isOpen && (

                                    <div
                                        className="selector-filter-dropdown"
                                    >

                                        <div
                                            className="selector-filter-dropdown-header"
                                        >
                                            <span>
                                                {filter.label}
                                            </span>

                                            {isActive && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const next = {
                                                            ...selectedFilters
                                                        };

                                                        delete next[
                                                            filter.key
                                                        ];

                                                        onFiltersChange(
                                                            next
                                                        );
                                                    }}
                                                >
                                                    Limpiar
                                                </button>
                                            )}
                                        </div>


                                        <div
                                            className="selector-filter-options"
                                        >

                                            {options.length === 0 ? (

                                                <div
                                                    className="selector-filter-empty"
                                                >
                                                    No hay opciones disponibles
                                                </div>

                                            ) : (

                                                options.map(
                                                    (option) => {

                                                        const checked =
                                                            (
                                                                selectedFilters[
                                                                filter.key
                                                                ] || []
                                                            ).includes(
                                                                option.key
                                                            );


                                                        return (

                                                            <label
                                                                key={
                                                                    option.key
                                                                }
                                                                className={
                                                                    `selector-filter-option ${checked
                                                                        ? "selected"
                                                                        : ""
                                                                    }`
                                                                }
                                                            >

                                                                <input
                                                                    type="checkbox"
                                                                    checked={
                                                                        checked
                                                                    }
                                                                    onChange={() =>
                                                                        toggleFilter(
                                                                            filter.key,
                                                                            option
                                                                        )
                                                                    }
                                                                />

                                                                <span
                                                                    className="selector-filter-checkbox"
                                                                >
                                                                    {checked && (
                                                                        <svg
                                                                            viewBox="0 0 24 24"
                                                                            fill="none"
                                                                        >
                                                                            <path
                                                                                d="m5 12 4 4L19 6"
                                                                                stroke="currentColor"
                                                                                strokeWidth="2.5"
                                                                                strokeLinecap="round"
                                                                                strokeLinejoin="round"
                                                                            />
                                                                        </svg>
                                                                    )}
                                                                </span>

                                                                <span>
                                                                    {
                                                                        option.label
                                                                    }
                                                                </span>

                                                            </label>

                                                        );

                                                    }
                                                )

                                            )}

                                        </div>

                                    </div>

                                )}

                            </div>

                        );

                    }
                )}

            </div>


            {/* =================================================
                FILTER ACTION
            ================================================= */}

            <button
                type="button"
                className="selector-clear-filters"
                onClick={onClearFilters}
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