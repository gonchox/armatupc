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

    maxPriceLimit = 2050
}) {

    // =========================================================
    // VALORES ACTUALES APLICADOS
    // =========================================================

    const currentMinPrice =
        minPrice ?? 0;

    const currentMaxPrice =
        maxPrice ?? maxPriceLimit;


    // =========================================================
    // VALORES TEMPORALES DEL SLIDER
    // =========================================================

    const [tempMinPrice, setTempMinPrice] =
        useState(currentMinPrice);

    const [tempMaxPrice, setTempMaxPrice] =
        useState(currentMaxPrice);


    // =========================================================
    // SLIDER REF
    // =========================================================

    const sliderRef =
        useRef(null);


    // =========================================================
    // THUMB QUE SE ESTÁ ARRASTRANDO
    // =========================================================

    const draggingThumb =
        useRef(null);


    // =========================================================
    // SINCRONIZAR CUANDO CAMBIAN LOS FILTROS DESDE AFUERA
    // =========================================================

    useEffect(() => {

        if (!draggingThumb.current) {

            setTempMinPrice(
                currentMinPrice
            );

            setTempMaxPrice(
                currentMaxPrice
            );

        }

    }, [
        currentMinPrice,
        currentMaxPrice
    ]);


    // =========================================================
    // FILTROS ACTIVOS
    // =========================================================

    const hasFilters =
        selectedCategory !== null ||
        selectedBrand !== null ||
        minPrice !== null ||
        maxPrice !== null ||
        available ||
        sort !== "name" ||
        direction !== "asc";


    // =========================================================
    // OBTENER PRECIO SEGÚN POSICIÓN
    // =========================================================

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


        // Redondear de S/ 10 en S/ 10

        value =
            Math.round(
                value / 10
            ) * 10;


        return value;

    };


    // =========================================================
    // APLICAR PRECIO CUANDO SE SUELTA
    // =========================================================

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


        draggingThumb.current =
            null;

    };


    // =========================================================
    // POINTER MOVE GLOBAL
    // =========================================================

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


            // =============================================
            // MÍNIMO
            // =============================================

            if (
                draggingThumb.current ===
                "min"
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


            // =============================================
            // MÁXIMO
            // =============================================

            if (
                draggingThumb.current ===
                "max"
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


    // =========================================================
    // INICIAR DRAG MÍNIMO
    // =========================================================

    const handleMinPointerDown = (event) => {

        event.preventDefault();

        event.stopPropagation();


        draggingThumb.current =
            "min";


        setTempMinPrice(
            currentMinPrice
        );

    };


    // =========================================================
    // INICIAR DRAG MÁXIMO
    // =========================================================

    const handleMaxPointerDown = (event) => {

        event.preventDefault();

        event.stopPropagation();


        draggingThumb.current =
            "max";


        setTempMaxPrice(
            currentMaxPrice
        );

    };


    // =========================================================
    // CLICK DIRECTO SOBRE LA BARRA
    // =========================================================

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


        // =============================================
        // MOVER MÍNIMO
        // =============================================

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


        // =============================================
        // MOVER MÁXIMO
        // =============================================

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


    // =========================================================
    // PORCENTAJES
    // =========================================================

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


    return (

        <aside className="products-sidebar">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="filters-header">

                <div>

                    <span>
                        FILTROS
                    </span>

                    <h2>
                        Filtrar productos
                    </h2>

                </div>


                {hasFilters && (

                    <button
                        type="button"
                        className="clear-filters"
                        onClick={onClearFilters}
                    >
                        Limpiar
                    </button>

                )}

            </div>


            {/* =================================================
                CATEGORÍA
            ================================================= */}

            <div className="filter-section">

                <div className="filter-section-header">

                    <span>
                        CATEGORÍA
                    </span>

                    <span>
                        −
                    </span>

                </div>


                <div className="filter-options">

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

                        <span>
                            Todas
                        </span>

                    </label>


                    {categories.map(category => (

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

                            <span>
                                {category.name}
                            </span>

                        </label>

                    ))}

                </div>

            </div>


            {/* =================================================
                MARCA
            ================================================= */}

            <div className="filter-section">

                <div className="filter-section-header">

                    <span>
                        MARCA
                    </span>

                    <span>
                        −
                    </span>

                </div>


                <div className="filter-options">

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

                        <span>
                            Todas
                        </span>

                    </label>


                    {brands.map(brand => (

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

                            <span>
                                {brand.name}
                            </span>

                        </label>

                    ))}

                </div>

            </div>


            {/* =================================================
                PRECIO
            ================================================= */}

            <div className="filter-section">

                <div className="filter-section-header">

                    <span>
                        PRECIO
                    </span>

                    <span>
                        −
                    </span>

                </div>


                <div className="price-range">


                    {/* VALORES */}

                    <div className="price-range-values">

                        <span>
                            S/ {tempMinPrice}
                        </span>

                        <span>
                            S/ {tempMaxPrice}
                        </span>

                    </div>


                    {/* SLIDER */}

                    <div
                        ref={sliderRef}
                        className="range-slider"
                        onPointerDown={
                            handleSliderPointerDown
                        }
                    >

                        <div
                            className="range-track"
                        ></div>


                        <div
                            className="range-progress"
                            style={{
                                left:
                                    `${minPercentage}%`,
                                right:
                                    `${100 - maxPercentage}%`
                            }}
                        ></div>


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
                        ></div>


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
                        ></div>

                    </div>


                    {/* LÍMITES */}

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

                <div className="filter-section-header">

                    <span>
                        DISPONIBILIDAD
                    </span>

                    <span>
                        −
                    </span>

                </div>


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

                        <span>
                            Solo disponibles
                        </span>

                    </label>

                </div>

            </div>


            {/* =================================================
                ORDENAR
            ================================================= */}

            <div className="filter-section">

                <div className="filter-section-header">

                    <span>
                        ORDENAR POR
                    </span>

                    <span>
                        −
                    </span>

                </div>


                <div className="filter-options">

                    <label className="filter-option">

                        <input
                            type="radio"
                            name="sort"
                            checked={
                                sort === "name" &&
                                direction === "asc"
                            }
                            onChange={() =>
                                onSortChange(
                                    "name-asc"
                                )
                            }
                        />

                        <span className="custom-checkbox"></span>

                        <span>
                            Nombre: A → Z
                        </span>

                    </label>


                    <label className="filter-option">

                        <input
                            type="radio"
                            name="sort"
                            checked={
                                sort === "name" &&
                                direction === "desc"
                            }
                            onChange={() =>
                                onSortChange(
                                    "name-desc"
                                )
                            }
                        />

                        <span className="custom-checkbox"></span>

                        <span>
                            Nombre: Z → A
                        </span>

                    </label>


                    <label className="filter-option">

                        <input
                            type="radio"
                            name="sort"
                            checked={
                                sort === "createdAt" &&
                                direction === "desc"
                            }
                            onChange={() =>
                                onSortChange(
                                    "newest"
                                )
                            }
                        />

                        <span className="custom-checkbox"></span>

                        <span>
                            Más recientes
                        </span>

                    </label>

                </div>

            </div>


            {/* =================================================
                FILTROS ACTIVOS
            ================================================= */}

            {hasFilters && (

                <div className="active-filters">

                    <span>
                        FILTROS ACTIVOS
                    </span>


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


                    {(minPrice !== null ||
                        maxPrice !== null) && (

                            <div className="active-filter">

                                Precio: S/ {currentMinPrice}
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