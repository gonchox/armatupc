import React, { useEffect, useRef, useState } from "react";
import "./ProductFilters.css";

function ProductFilters({
    categories = [],
    brands = [],

    selectedCategory,
    onCategoryChange,

    selectedBrand,
    onBrandChange,

    minPrice,
    maxPrice,
    onMinPriceChange,
    onMaxPriceChange,

    available,
    onAvailableChange,

    sort,
    direction,
    onSortChange,

    onClearFilters,

    // NUEVO
    totalElements = 0,
    categoryCounts = {},
    brandCounts = {},

    maxPriceLimit = 2050
}) {

    /* =========================================================
       VALORES ACTUALES
    ========================================================= */

    const currentMinPrice = minPrice ?? 0;

    const currentMaxPrice =
        maxPrice ?? maxPriceLimit;


    /* =========================================================
       VALORES TEMPORALES DEL SLIDER
    ========================================================= */

    const [tempMinPrice, setTempMinPrice] =
        useState(currentMinPrice);

    const [tempMaxPrice, setTempMaxPrice] =
        useState(currentMaxPrice);


    /* =========================================================
       REFERENCIA DEL SLIDER
    ========================================================= */

    const sliderRef = useRef(null);


    /* =========================================================
       THUMB ACTUALMENTE ARRASTRADO
    ========================================================= */

    const draggingThumb = useRef(null);


    /* =========================================================
       SINCRONIZAR SLIDER
    ========================================================= */

    useEffect(() => {

        if (!draggingThumb.current) {

            setTempMinPrice(currentMinPrice);

            setTempMaxPrice(currentMaxPrice);
        }

    }, [
        currentMinPrice,
        currentMaxPrice
    ]);


    /* =========================================================
       FILTROS ACTIVOS
    ========================================================= */

    const hasFilters =
        selectedCategory !== null ||
        selectedBrand !== null ||
        minPrice !== null ||
        maxPrice !== null ||
        available ||
        sort !== "name" ||
        direction !== "asc";


    /* =========================================================
       OBTENER CONTEO DE CATEGORÍA
    ========================================================= */

    const getCategoryCount = (category) => {

        if (
            category.count !== undefined &&
            category.count !== null
        ) {
            return category.count;
        }

        if (
            category.productCount !== undefined &&
            category.productCount !== null
        ) {
            return category.productCount;
        }

        if (
            category.total !== undefined &&
            category.total !== null
        ) {
            return category.total;
        }

        if (
            categoryCounts[category.id] !== undefined
        ) {
            return categoryCounts[category.id];
        }

        return null;
    };


    /* =========================================================
       OBTENER CONTEO DE MARCA
    ========================================================= */

    const getBrandCount = (brand) => {

        if (
            brand.count !== undefined &&
            brand.count !== null
        ) {
            return brand.count;
        }

        if (
            brand.productCount !== undefined &&
            brand.productCount !== null
        ) {
            return brand.productCount;
        }

        if (
            brand.total !== undefined &&
            brand.total !== null
        ) {
            return brand.total;
        }

        if (
            brandCounts[brand.id] !== undefined
        ) {
            return brandCounts[brand.id];
        }

        return null;
    };


    /* =========================================================
       OBTENER PRECIO DESDE POSICIÓN
    ========================================================= */

    const getPriceFromPosition = (clientX) => {

        if (!sliderRef.current) {
            return 0;
        }

        const rect =
            sliderRef.current.getBoundingClientRect();

        let percentage =
            (clientX - rect.left) /
            rect.width;

        percentage =
            Math.max(
                0,
                Math.min(
                    1,
                    percentage
                )
            );

        let value =
            percentage *
            maxPriceLimit;

        value =
            Math.round(
                value / 10
            ) * 10;

        return value;
    };


    /* =========================================================
       APLICAR PRECIO
    ========================================================= */

    const applyPriceFilter = () => {

        if (
            draggingThumb.current === "min"
        ) {

            if (
                tempMinPrice !== currentMinPrice
            ) {

                onMinPriceChange(
                    tempMinPrice
                );
            }
        }


        if (
            draggingThumb.current === "max"
        ) {

            if (
                tempMaxPrice !== currentMaxPrice
            ) {

                onMaxPriceChange(
                    tempMaxPrice
                );
            }
        }

        draggingThumb.current = null;
    };


    /* =========================================================
       POINTER MOVE GLOBAL
    ========================================================= */

    useEffect(() => {

        const handlePointerMove = (event) => {

            if (
                !draggingThumb.current
            ) {
                return;
            }

            const value =
                getPriceFromPosition(
                    event.clientX
                );


            /* =====================================================
               MÍNIMO
            ===================================================== */

            if (
                draggingThumb.current === "min"
            ) {

                const newValue =
                    Math.max(
                        0,
                        Math.min(
                            value,
                            tempMaxPrice - 10
                        )
                    );

                setTempMinPrice(
                    newValue
                );
            }


            /* =====================================================
               MÁXIMO
            ===================================================== */

            if (
                draggingThumb.current === "max"
            ) {

                const newValue =
                    Math.min(
                        maxPriceLimit,
                        Math.max(
                            value,
                            tempMinPrice + 10
                        )
                    );

                setTempMaxPrice(
                    newValue
                );
            }
        };


        const handlePointerUp = () => {

            if (
                draggingThumb.current
            ) {

                applyPriceFilter();
            }
        };


        window.addEventListener(
            "pointermove",
            handlePointerMove
        );

        window.addEventListener(
            "pointerup",
            handlePointerUp
        );


        return () => {

            window.removeEventListener(
                "pointermove",
                handlePointerMove
            );

            window.removeEventListener(
                "pointerup",
                handlePointerUp
            );
        };

    }, [
        tempMinPrice,
        tempMaxPrice,
        currentMinPrice,
        currentMaxPrice,
        maxPriceLimit
    ]);


    /* =========================================================
       INICIAR DRAG MÍNIMO
    ========================================================= */

    const handleMinPointerDown = (event) => {

        event.preventDefault();
        event.stopPropagation();

        draggingThumb.current = "min";

        setTempMinPrice(
            currentMinPrice
        );
    };


    /* =========================================================
       INICIAR DRAG MÁXIMO
    ========================================================= */

    const handleMaxPointerDown = (event) => {

        event.preventDefault();
        event.stopPropagation();

        draggingThumb.current = "max";

        setTempMaxPrice(
            currentMaxPrice
        );
    };


    /* =========================================================
       CLICK SOBRE SLIDER
    ========================================================= */

    const handleSliderPointerDown = (event) => {

        if (
            event.target.closest(
                ".range-thumb"
            )
        ) {
            return;
        }

        event.preventDefault();

        const value =
            getPriceFromPosition(
                event.clientX
            );

        const distanceToMin =
            Math.abs(
                value -
                tempMinPrice
            );

        const distanceToMax =
            Math.abs(
                value -
                tempMaxPrice
            );


        /* =====================================================
           MOVER MÍNIMO
        ===================================================== */

        if (
            distanceToMin <=
            distanceToMax
        ) {

            const newValue =
                Math.max(
                    0,
                    Math.min(
                        value,
                        tempMaxPrice - 10
                    )
                );

            setTempMinPrice(
                newValue
            );

            onMinPriceChange(
                newValue
            );
        }


        /* =====================================================
           MOVER MÁXIMO
        ===================================================== */

        else {

            const newValue =
                Math.min(
                    maxPriceLimit,
                    Math.max(
                        value,
                        tempMinPrice + 10
                    )
                );

            setTempMaxPrice(
                newValue
            );

            onMaxPriceChange(
                newValue
            );
        }
    };


    /* =========================================================
       PORCENTAJES
    ========================================================= */

    const minPercentage =
        (
            tempMinPrice /
            maxPriceLimit
        ) * 100;

    const maxPercentage =
        (
            tempMaxPrice /
            maxPriceLimit
        ) * 100;


    /* =========================================================
       RENDER
    ========================================================= */

    return (

        <aside className="products-sidebar">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="filters-header">

                <div className="filters-title">

                    <span className="filters-icon">

                        <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                d="M4 5h16M7 12h10M10 19h4"
                            />
                        </svg>

                    </span>

                    <span>
                        Filtros
                    </span>

                </div>


                {hasFilters && (

                    <button
                        type="button"
                        className="clear-filters"
                        onClick={onClearFilters}
                    >
                        Limpiar todo
                    </button>

                )}

            </div>


            {/* =================================================
                CATEGORÍA
            ================================================= */}

            <div className="filter-section">

                <button
                    type="button"
                    className="filter-section-header"
                >

                    <span>
                        Categoría
                    </span>

                    <span className="filter-chevron">
                        ⌃
                    </span>

                </button>


                <div className="filter-options">

                    {/* TODAS */}

                    <label className="filter-option">

                        <input
                            type="radio"
                            name="category"
                            checked={
                                selectedCategory === null
                            }
                            onChange={() =>
                                onCategoryChange(null)
                            }
                        />

                        <span className="custom-checkbox"></span>

                        <span className="filter-option-name">
                            Todas
                        </span>

                        {totalElements > 0 && (
                            <span className="filter-option-count">
                                {totalElements}
                            </span>
                        )}

                    </label>


                    {/* CATEGORÍAS */}

                    {categories.map(category => {

                        const count =
                            getCategoryCount(category);

                        return (

                            <label
                                className="filter-option"
                                key={category.id}
                            >

                                <input
                                    type="radio"
                                    name="category"
                                    checked={
                                        selectedCategory ===
                                        category.id
                                    }
                                    onChange={() =>
                                        onCategoryChange(
                                            category.id
                                        )
                                    }
                                />

                                <span className="custom-checkbox"></span>

                                <span className="filter-option-name">
                                    {category.name}
                                </span>

                                {count !== null && (
                                    <span className="filter-option-count">
                                        {count}
                                    </span>
                                )}

                            </label>
                        );
                    })}

                </div>

            </div>


            {/* =================================================
                MARCA
            ================================================= */}

            <div className="filter-section">

                <button
                    type="button"
                    className="filter-section-header"
                >

                    <span>
                        Marca
                    </span>

                    <span className="filter-chevron">
                        ⌃
                    </span>

                </button>


                <div className="filter-options">

                    {/* TODAS */}

                    <label className="filter-option">

                        <input
                            type="radio"
                            name="brand"
                            checked={
                                selectedBrand === null
                            }
                            onChange={() =>
                                onBrandChange(null)
                            }
                        />

                        <span className="custom-checkbox"></span>

                        <span className="filter-option-name">
                            Todas
                        </span>

                        {totalElements > 0 && (
                            <span className="filter-option-count">
                                {totalElements}
                            </span>
                        )}

                    </label>


                    {/* MARCAS */}

                    {brands.map(brand => {

                        const count =
                            getBrandCount(brand);

                        return (

                            <label
                                className="filter-option"
                                key={brand.id}
                            >

                                <input
                                    type="radio"
                                    name="brand"
                                    checked={
                                        selectedBrand ===
                                        brand.id
                                    }
                                    onChange={() =>
                                        onBrandChange(
                                            brand.id
                                        )
                                    }
                                />

                                <span className="custom-checkbox"></span>

                                <span className="filter-option-name">
                                    {brand.name}
                                </span>

                                {count !== null && (
                                    <span className="filter-option-count">
                                        {count}
                                    </span>
                                )}

                            </label>
                        );
                    })}

                </div>

            </div>


            {/* =================================================
                PRECIO
            ================================================= */}

            <div className="filter-section">

                <button
                    type="button"
                    className="filter-section-header"
                >

                    <span>
                        Precio
                    </span>

                    <span className="filter-chevron">
                        ⌃
                    </span>

                </button>


                <div className="price-range">

                    <div className="price-range-values">

                        <span>
                            S/ {tempMinPrice}
                        </span>

                        <span>
                            S/ {tempMaxPrice}
                        </span>

                    </div>


                    <div
                        ref={sliderRef}
                        className="range-slider"
                        onPointerDown={
                            handleSliderPointerDown
                        }
                    >

                        <div className="range-track" />

                        <div
                            className="range-progress"
                            style={{
                                left:
                                    `${minPercentage}%`,
                                right:
                                    `${100 - maxPercentage}%`
                            }}
                        />


                        {/* MÍNIMO */}

                        <div
                            className="range-thumb range-thumb-min"
                            style={{
                                left:
                                    `${minPercentage}%`
                            }}
                            onPointerDown={
                                handleMinPointerDown
                            }
                        />


                        {/* MÁXIMO */}

                        <div
                            className="range-thumb range-thumb-max"
                            style={{
                                left:
                                    `${maxPercentage}%`
                            }}
                            onPointerDown={
                                handleMaxPointerDown
                            }
                        />

                    </div>


                    <div className="price-range-labels">

                        <span>
                            S/ 0
                        </span>

                        <span>
                            S/ {maxPriceLimit}
                        </span>

                    </div>

                </div>

            </div>


            {/* =================================================
                DISPONIBILIDAD
            ================================================= */}

            <div className="filter-section">

                <button
                    type="button"
                    className="filter-section-header"
                >

                    <span>
                        Disponibilidad
                    </span>

                    <span className="filter-chevron">
                        ⌃
                    </span>

                </button>


                <div className="filter-options">

                    <label className="filter-option">

                        <input
                            type="checkbox"
                            checked={available}
                            onChange={event =>
                                onAvailableChange(
                                    event.target.checked
                                )
                            }
                        />

                        <span className="custom-checkbox"></span>

                        <span className="filter-option-name">
                            Solo disponibles
                        </span>

                    </label>

                </div>

            </div>


            {/* =================================================
                FILTROS ACTIVOS
            ================================================= */}

            {hasFilters && (

                <div className="active-filters">

                    <span className="active-filters-title">
                        FILTROS ACTIVOS
                    </span>


                    {/* CATEGORÍA */}

                    {selectedCategory !== null && (

                        <div className="active-filter">

                            {
                                categories.find(
                                    category =>
                                        category.id ===
                                        selectedCategory
                                )?.name
                            }

                            <button
                                type="button"
                                onClick={() =>
                                    onCategoryChange(null)
                                }
                            >
                                ×
                            </button>

                        </div>

                    )}


                    {/* MARCA */}

                    {selectedBrand !== null && (

                        <div className="active-filter">

                            {
                                brands.find(
                                    brand =>
                                        brand.id ===
                                        selectedBrand
                                )?.name
                            }

                            <button
                                type="button"
                                onClick={() =>
                                    onBrandChange(null)
                                }
                            >
                                ×
                            </button>

                        </div>

                    )}


                    {/* PRECIO */}

                    {(minPrice !== null ||
                        maxPrice !== null) && (

                            <div className="active-filter">

                                Precio:
                                {" "}
                                S/ {currentMinPrice}
                                {" - "}
                                S/ {currentMaxPrice}

                                <button
                                    type="button"
                                    onClick={() => {

                                        onMinPriceChange(null);
                                        onMaxPriceChange(null);

                                    }}
                                >
                                    ×
                                </button>

                            </div>

                        )}


                    {/* DISPONIBILIDAD */}

                    {available && (

                        <div className="active-filter">

                            Disponibles

                            <button
                                type="button"
                                onClick={() =>
                                    onAvailableChange(false)
                                }
                            >
                                ×
                            </button>

                        </div>

                    )}

                </div>

            )}

        </aside>
    );
}

export default ProductFilters;