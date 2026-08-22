import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Header from "../components/Header";
import { checkBuildCompatibility } from "../utils/compatibility";
import { calculatePowerConsumption } from "../utils/powerConsumption";

import "../styles/Builder.css";


// =========================================================
// OBTENER PRECIO DEL PRODUCTO
// =========================================================

const getProductPrice = (product) => {
    if (!product) {
        return 0;
    }

    if (
        product.price !== undefined &&
        product.price !== null &&
        product.price !== ""
    ) {
        const price = Number(product.price);

        if (!Number.isNaN(price)) {
            return price;
        }
    }

    if (
        product.bestPrice &&
        typeof product.bestPrice === "object" &&
        product.bestPrice.price !== undefined &&
        product.bestPrice.price !== null
    ) {
        const price = Number(product.bestPrice.price);

        if (!Number.isNaN(price)) {
            return price;
        }
    }

    if (
        product.listing &&
        typeof product.listing === "object" &&
        product.listing.price !== undefined &&
        product.listing.price !== null
    ) {
        const price = Number(product.listing.price);

        if (!Number.isNaN(price)) {
            return price;
        }
    }

    if (
        product.lowestPrice !== undefined &&
        product.lowestPrice !== null &&
        product.lowestPrice !== ""
    ) {
        const price = Number(product.lowestPrice);

        if (!Number.isNaN(price)) {
            return price;
        }
    }

    if (
        product.bestPrice !== undefined &&
        product.bestPrice !== null &&
        product.bestPrice !== ""
    ) {
        const price = Number(product.bestPrice);

        if (!Number.isNaN(price)) {
            return price;
        }
    }

    if (
        Array.isArray(product.listings) &&
        product.listings.length > 0
    ) {
        const validListing = product.listings.find(
            (listing) =>
                listing &&
                listing.price !== undefined &&
                listing.price !== null
        );

        if (validListing) {
            const price = Number(validListing.price);

            if (!Number.isNaN(price)) {
                return price;
            }
        }
    }

    return 0;
};


// =========================================================
// INFORMACION COMERCIAL
// =========================================================

const getProductAvailability = (product) => {
    if (!product) {
        return "Sin información";
    }

    if (product.available === true) {
        return "En stock";
    }

    if (product.available === false) {
        return "No disponible";
    }

    if (
        product.stock !== undefined &&
        product.stock !== null
    ) {
        const stock = Number(product.stock);

        if (!Number.isNaN(stock)) {
            return stock > 0
                ? "En stock"
                : "Sin stock";
        }
    }

    return "Consultar";
};


const getProductStore = (product) => {
    if (!product) {
        return "—";
    }

    return (
        product.storeName ||
        product.store_name ||
        product.store?.name ||
        product.listing?.storeName ||
        product.listing?.store_name ||
        product.listing?.store?.name ||
        "—"
    );
};


const getProductStock = (product) => {
    if (!product) {
        return null;
    }

    if (
        product.stock !== undefined &&
        product.stock !== null
    ) {
        const stock = Number(product.stock);

        if (!Number.isNaN(stock)) {
            return stock;
        }
    }

    return null;
};


// =========================================================
// OBTENER URL DEL PRODUCTO
// =========================================================

const getProductUrl = (product) => {
    if (!product) {
        return null;
    }

    return (
        product.product_url ||
        product.productUrl ||
        product.affiliateUrl ||
        product.listing?.product_url ||
        product.listing?.productUrl ||
        product.listing?.affiliateUrl ||
        null
    );
};


// =========================================================
// OBTENER ESPECIFICACIONES
// =========================================================

const getSpecifications = (product) => {
    if (!product) {
        return {};
    }

    return (
        product.specifications ||
        product.specification ||
        {}
    );
};


// =========================================================
// OBTENER POTENCIA DE LA FUENTE
// =========================================================

const getPsuWattage = (product) => {
    if (!product) {
        return 0;
    }

    const specifications = getSpecifications(product);

    const wattage =
        specifications.wattage ||
        product.wattage ||
        0;

    if (typeof wattage === "number") {
        return wattage;
    }

    if (typeof wattage === "string") {
        const match = wattage.match(/\d+/);

        if (match) {
            return Number(match[0]);
        }
    }

    return 0;
};


// =========================================================
// BUILDER
// =========================================================

function Builder() {

    const navigate = useNavigate();
    const location = useLocation();


    // =====================================================
    // ESTADO INICIAL
    // =====================================================

    const emptyBuild = {

        // Principales
        cpu: null,
        cooler: null,
        motherboard: null,
        memory: null,
        storage: null,
        gpu: null,
        case: null,
        psu: null,

        // Opcionales
        monitor: null,
        keyboard: null,
        mouse: null,
        ups: null
    };


    // =====================================================
    // RECUPERAR BUILD GUARDADO
    // =====================================================

    const getSavedBuild = () => {

        try {

            const savedBuild =
                sessionStorage.getItem(
                    "armatupc-build"
                );

            if (savedBuild) {

                const parsedBuild =
                    JSON.parse(savedBuild);

                console.log(
                    "BUILD RECUPERADO DE SESSION STORAGE:",
                    parsedBuild
                );

                return {
                    ...emptyBuild,
                    ...parsedBuild
                };
            }

        } catch (error) {

            console.error(
                "Error recuperando build:",
                error
            );
        }

        return {
            ...emptyBuild
        };
    };


    // =====================================================
    // ESTADO DEL BUILD
    // =====================================================

    const [build, setBuild] = useState(
        getSavedBuild
    );


    // =====================================================
    // COMPATIBILIDAD
    // =====================================================

    const compatibility =
        checkBuildCompatibility(build);

    const compatibilityIssues =
        compatibility.issues || [];

    const isCompatible =
        compatibility.compatible;


    // =====================================================
    // GUARDAR BUILD AUTOMATICAMENTE
    // =====================================================

    useEffect(() => {

        try {

            sessionStorage.setItem(
                "armatupc-build",
                JSON.stringify(build)
            );

            console.log(
                "BUILD GUARDADO:",
                build
            );

        } catch (error) {

            console.error(
                "Error guardando build:",
                error
            );
        }

    }, [build]);


    // =====================================================
    // COMPONENTES PRINCIPALES
    // =====================================================

    const mainComponents = [

        {
            key: "cpu",
            name: "CPU",
            description: "Procesador",
            icon: "🧠",
            selectorType: "cpu"
        },

        {
            key: "cooler",
            name: "CPU Cooler",
            description: "Refrigeración",
            icon: "❄️",
            selectorType: "cpu-cooler"
        },

        {
            key: "motherboard",
            name: "Motherboard",
            description: "Placa madre",
            icon: "🖥️",
            selectorType: "motherboard"
        },

        {
            key: "memory",
            name: "Memoria",
            description: "RAM",
            icon: "💾",
            selectorType: "memoria"
        },

        {
            key: "storage",
            name: "Almacenamiento",
            description: "SSD / NVMe",
            icon: "💿",
            selectorType: "storage"
        },

        {
            key: "gpu",
            name: "Video Card",
            description: "Tarjeta gráfica",
            icon: "🎮",
            selectorType: "video-card"
        },

        {
            key: "case",
            name: "Case",
            description: "Gabinete",
            icon: "🖥️",
            selectorType: "case"
        },

        {
            key: "psu",
            name: "Power Supply",
            description: "Fuente de poder",
            icon: "⚡",
            selectorType: "power-supply"
        }

    ];


    // =====================================================
    // COMPONENTES OPCIONALES
    // =====================================================

    const optionalComponents = [

        {
            key: "monitor",
            name: "Monitor",
            description: "Pantalla",
            icon: "🖥️",
            selectorType: "monitor"
        },

        {
            key: "keyboard",
            name: "Teclado",
            description: "Periférico",
            icon: "⌨️",
            selectorType: "teclado"
        },

        {
            key: "mouse",
            name: "Mouse",
            description: "Periférico",
            icon: "🖱️",
            selectorType: "mouse"
        },

        {
            key: "ups",
            name: "Estabilizador",
            description: "Protección eléctrica",
            icon: "🔌",
            selectorType: "estabilizador-ups"
        }

    ];


    // =====================================================
    // TODOS LOS COMPONENTES
    // =====================================================

    const allComponents = [
        ...mainComponents,
        ...optionalComponents
    ];


    // =====================================================
    // RECIBIR PRODUCTO DEL SELECTOR
    // =====================================================

    useEffect(() => {

        const selectedProduct =
            location.state?.selectedProduct;

        const componentType =
            location.state?.componentType;


        if (
            !selectedProduct ||
            !componentType
        ) {
            return;
        }


        console.log(
            "========================================"
        );

        console.log(
            "PRODUCTO RECIBIDO DEL SELECTOR:",
            selectedProduct
        );

        console.log(
            "TIPO DE COMPONENTE:",
            componentType
        );


        // =================================================
        // BUSCAR COMPONENTE
        // =================================================

        const component =
            allComponents.find(
                (item) =>
                    item.selectorType === componentType
            );


        if (!component) {

            console.error(
                "No se encontró componente para:",
                componentType
            );

            return;
        }


        // =================================================
        // OBTENER PRECIO
        // =================================================

        const normalizedPrice =
            getProductPrice(
                selectedProduct
            );


        console.log(
            "PRECIO DETECTADO:",
            normalizedPrice
        );


        // =================================================
        // PRODUCTO FINAL
        // =================================================

        const productToSave = {

            ...selectedProduct,

            price: normalizedPrice

        };


        console.log(
            "PRODUCTO FINAL QUE SE GUARDARÁ:",
            productToSave
        );


        console.log(
            "SE GUARDARÁ EN:",
            component.key
        );


        // =================================================
        // GUARDAR SIN BORRAR NADA
        // =================================================

        setBuild((current) => {

            const updatedBuild = {

                ...emptyBuild,

                ...current,

                [component.key]:
                    productToSave

            };


            console.log(
                "BUILD COMPLETO DESPUÉS DE AGREGAR:",
                updatedBuild
            );


            return updatedBuild;

        });


        // =================================================
        // LIMPIAR STATE
        // =================================================

        navigate(
            "/builder",
            {
                replace: true,
                state: null
            }
        );


    }, [location.state, navigate]);


    // =====================================================
    // PRECIOS
    // =====================================================

    const total =
        Object.values(build).reduce(

            (sum, product) => {

                return (
                    sum +
                    getProductPrice(product)
                );

            },

            0

        );


    // =====================================================
    // TOTAL COMPONENTES PRINCIPALES
    // =====================================================

    const mainTotal =
        mainComponents.reduce(

            (sum, component) => {

                return (
                    sum +
                    getProductPrice(
                        build[component.key]
                    )
                );

            },

            0

        );


    // =====================================================
    // TOTAL COMPONENTES OPCIONALES
    // =====================================================

    const optionalTotal =
        optionalComponents.reduce(

            (sum, component) => {

                return (
                    sum +
                    getProductPrice(
                        build[component.key]
                    )
                );

            },

            0

        );


    // =====================================================
    // CANTIDAD COMPONENTES PRINCIPALES
    // =====================================================

    const selectedMainCount =
        mainComponents.filter(
            (component) =>
                build[component.key]
        ).length;


    // =====================================================
    // CONSUMO ESTIMADO
    // =====================================================

    /*
     * IMPORTANTE:
     *
     * Nuestro build utiliza:
     *
     * storage
     *
     * mientras que algunos utilities podrían utilizar:
     *
     * almacenamiento
     *
     * Por eso enviamos ambas referencias al cálculo.
     */

    const powerBuild = {
        ...build,
        almacenamiento: build.storage
    };


    let powerConsumption = 0;

    try {

        powerConsumption =
            calculatePowerConsumption(
                powerBuild
            );

        if (
            typeof powerConsumption !== "number" ||
            Number.isNaN(powerConsumption)
        ) {
            powerConsumption = 0;
        }

    } catch (error) {

        console.error(
            "Error calculando consumo:",
            error
        );

        powerConsumption = 0;
    }


    // =====================================================
    // FUENTE
    // =====================================================

    const psuWattage =
        getPsuWattage(build.psu);


    const psuMargin =
        psuWattage > 0
            ? psuWattage - powerConsumption
            : null;


    // =====================================================
    // ESTADO DE LA FUENTE
    // =====================================================

    const psuStatus =
        !build.psu
            ? "none"
            : psuMargin === null
                ? "unknown"
                : psuMargin < 0
                    ? "insufficient"
                    : "ok";


    // =====================================================
    // SELECCIONAR COMPONENTE
    // =====================================================

    const handleSelect = (component) => {

        console.log(
            "========================================"
        );

        console.log(
            "SELECCIONANDO COMPONENTE:",
            component
        );

        console.log(
            "BUILD ANTES DE IR AL SELECTOR:",
            build
        );


        // =================================================
        // GUARDAR ANTES DE NAVEGAR
        // =================================================

        try {

            sessionStorage.setItem(
                "armatupc-build",
                JSON.stringify(build)
            );

        } catch (error) {

            console.error(
                "No se pudo guardar el build:",
                error
            );
        }


        // =================================================
        // IR AL SELECTOR
        // =================================================

        navigate(
            `/builder/seleccionar/${component.selectorType}`,
            {
                state: {
                    build
                }
            }
        );

    };


    // =====================================================
    // ELIMINAR COMPONENTE
    // =====================================================

    const handleRemove = (key) => {

        console.log(
            "Eliminando componente:",
            key
        );


        setBuild((current) => {

            const updatedBuild = {

                ...current,

                [key]: null

            };


            console.log(
                "BUILD DESPUÉS DE ELIMINAR:",
                updatedBuild
            );


            return updatedBuild;

        });

    };


    // =====================================================
    // RENDER COMPONENTE
    // =====================================================

    const renderComponent = (
        component,
        index,
        isOptional = false
    ) => {

        const selected =
            build[component.key];


        const selectedPrice =
            getProductPrice(selected);


        const productUrl =
            getProductUrl(selected);


        const productStore =
            getProductStore(selected);


        return (

            <article

                className={`component-row ${selected
                        ? "component-selected"
                        : ""
                    } ${isOptional
                        ? "optional-component-row"
                        : ""
                    }`}

                key={component.key}

            >

                {/* NUMERO */}

                {!isOptional ? (

                    <div className="component-number">

                        {index + 1}

                    </div>

                ) : (

                    <div className="component-number optional-number">

                        +

                    </div>

                )}


                {/* ICONO */}

                <div className="component-icon">

                    {component.icon}

                </div>


                {/* INFORMACION */}

                <div className="component-info">

                    <span className="component-name">

                        {component.name}

                        {isOptional && (

                            <span className="optional-badge">

                                OPCIONAL

                            </span>

                        )}

                    </span>


                    <span className="component-description">

                        {component.description}

                    </span>

                </div>


                {/* PRODUCTO SELECCIONADO */}

                {selected ? (

                    <div className="selected-product">


                        {/* INFORMACION DEL PRODUCTO */}

                        <div className="selected-product-main">

                            <div className="selected-product-name-row">

                                <strong>

                                    {selected.name}

                                </strong>

                            </div>


                            {selected.brandName && (

                                <span className="selected-product-brand">

                                    {selected.brandName}

                                </span>

                            )}


                            {selected.sku && (

                                <span className="selected-product-sku">

                                    SKU: {selected.sku}

                                </span>

                            )}

                        </div>


                        {/* INFORMACION COMERCIAL */}

                        <div className="selected-product-commercial">


                            {/* PRECIO */}

                            <div className="selected-product-commercial-item">

                                <span className="commercial-label">

                                    Precio

                                </span>

                                <strong className="selected-product-price">

                                    {selectedPrice > 0

                                        ? `S/ ${selectedPrice.toFixed(2)}`

                                        : "Consultar"}

                                </strong>

                            </div>


                            {/* DISPONIBILIDAD */}

                            <div className="selected-product-commercial-item">

                                <span className="commercial-label">

                                    Disponibilidad

                                </span>

                                <strong

                                    className={`availability-value ${selected.available === false
                                            ? "availability-unavailable"
                                            : "availability-available"
                                        }`}

                                >

                                    <span className="availability-dot"></span>

                                    {getProductAvailability(
                                        selected
                                    )}

                                </strong>


                                {getProductStock(selected) !== null && (

                                    <small className="stock-value">

                                        {getProductStock(selected)}
                                        {" "}unidad(es)

                                    </small>

                                )}

                            </div>


                            {/* TIENDA */}

                            <div className="selected-product-commercial-item">

                                <span className="commercial-label">

                                    Tienda

                                </span>


                                {productUrl ? (

                                    <a

                                        href={productUrl}

                                        target="_blank"

                                        rel="noopener noreferrer"

                                        className="selected-product-store"

                                        title={`Ver producto en ${productStore}`}

                                    >

                                        {productStore}

                                    </a>

                                ) : (

                                    <span className="selected-product-store">

                                        {productStore}

                                    </span>

                                )}

                            </div>


                        </div>


                        {/* ACCIONES */}

                        <div className="selected-product-actions">

                            <button

                                type="button"

                                className="remove-button"

                                onClick={() =>
                                    handleRemove(
                                        component.key
                                    )
                                }

                                aria-label={`Eliminar ${component.name}`}

                                title="Eliminar"

                            >

                                ×

                            </button>

                        </div>


                    </div>

                ) : (

                    <button

                        className="select-component-button"

                        onClick={() =>
                            handleSelect(
                                component
                            )
                        }

                    >

                        + Seleccionar

                    </button>

                )}


            </article>

        );

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="builder-page">

            <Header />


            <main className="builder-container">


                {/* =========================================
                    HEADER
                ========================================= */}

                <section className="builder-header">

                    <div>

                        <span className="builder-label">

                            ARMA TU PC

                        </span>


                        <h1>

                            Construye tu PC

                        </h1>


                        <p>

                            Selecciona tus componentes y
                            encuentra la mejor combinación
                            de precio y rendimiento.

                        </p>

                    </div>


                    <div className="builder-status">

                        <span>

                            {selectedMainCount}/8 componentes

                        </span>


                        <strong>

                            S/ {total.toFixed(2)}

                        </strong>

                    </div>

                </section>


                {/* =========================================
                    BUILDER
                ========================================= */}

                <section className="builder-layout">


                    {/* =====================================
                        COMPONENTES
                    ===================================== */}

                    <div className="builder-components">


                        {/* PRINCIPALES */}

                        <div className="builder-section-title">

                            <div>

                                <span>

                                    COMPONENTES PRINCIPALES

                                </span>


                                <h2>

                                    Elige las piezas de tu PC

                                </h2>

                            </div>

                        </div>


                        <div className="component-list">

                            {mainComponents.map(
                                (component, index) =>
                                    renderComponent(
                                        component,
                                        index,
                                        false
                                    )
                            )}

                        </div>


                        {/* OPCIONALES */}

                        <div className="builder-section-title optional-section-title">

                            <div>

                                <span>

                                    OPCIONALES

                                </span>


                                <h2>

                                    Completa tu setup

                                </h2>


                                <p>

                                    Agrega estos elementos
                                    solo si los necesitas.

                                </p>

                            </div>

                        </div>


                        <div className="component-list optional-list">

                            {optionalComponents.map(
                                (component, index) =>
                                    renderComponent(
                                        component,
                                        index,
                                        true
                                    )
                            )}

                        </div>


                    </div>


                    {/* =====================================
                        RESUMEN
                    ===================================== */}

                    <aside className="build-summary">


                        <div className="summary-header">

                            <span>

                                MI PC

                            </span>


                            <h2>

                                Tu configuración

                            </h2>

                        </div>


                        {/* =================================
                            STATUS
                        ================================= */}

                        <div
                            className={`summary-status ${!isCompatible
                                    ? "summary-status-error"
                                    : ""
                                }`}
                        >

                            <div className="status-icon">

                                {isCompatible
                                    ? "✓"
                                    : "!"}

                            </div>


                            <div>

                                <strong>

                                    {!isCompatible

                                        ? "Hay incompatibilidades"

                                        : selectedMainCount === 8

                                            ? "Configuración completa"

                                            : "Configuración inicial"}

                                </strong>


                                <p>

                                    {!isCompatible

                                        ? `${compatibilityIssues.length} incompatibilidad${compatibilityIssues.length !== 1
                                            ? "es"
                                            : ""
                                        } detectada${compatibilityIssues.length !== 1
                                            ? "s"
                                            : ""
                                        }`

                                        : selectedMainCount === 8

                                            ? "Todos los componentes principales seleccionados"

                                            : "Selecciona tus componentes"}

                                </p>

                            </div>

                        </div>


                        {/* =================================
                            ALERTAS DE COMPATIBILIDAD
                        ================================= */}

                        {!isCompatible && (

                            <div className="compatibility-alert">

                                <div className="compatibility-alert-title">

                                    ⚠ Revisa tu configuración

                                </div>


                                <div className="compatibility-alert-list">

                                    {compatibilityIssues.map(
                                        (issue, index) => (

                                            <div
                                                className="compatibility-alert-item"
                                                key={`${issue.components?.join("-") ||
                                                    "issue"
                                                    }-${index}`}
                                            >

                                                <span className="compatibility-alert-dot">

                                                    !

                                                </span>


                                                <span>

                                                    {issue.message}

                                                </span>

                                            </div>

                                        )
                                    )}

                                </div>

                            </div>

                        )}


                        {/* =================================
                            PRINCIPALES
                        ================================= */}

                        <div className="summary-group">

                            <div className="summary-group-title">

                                Componentes principales

                            </div>


                            <div className="summary-components">

                                {mainComponents.map(
                                    (component) => {

                                        const selected =
                                            build[
                                            component.key
                                            ];


                                        const price =
                                            getProductPrice(
                                                selected
                                            );


                                        return (

                                            <div
                                                className="summary-item"
                                                key={
                                                    component.key
                                                }
                                            >

                                                <span>

                                                    {component.name}

                                                </span>


                                                <strong>

                                                    {selected

                                                        ? price > 0

                                                            ? `S/ ${price.toFixed(
                                                                2
                                                            )}`

                                                            : "Seleccionado"

                                                        : "—"}

                                                </strong>

                                            </div>

                                        );

                                    }

                                )}

                            </div>

                        </div>


                        {/* =================================
                            OPCIONALES
                        ================================= */}

                        <div className="summary-group optional-summary">

                            <div className="summary-group-title">

                                Opcionales

                            </div>


                            <div className="summary-components">

                                {optionalComponents.map(
                                    (component) => {

                                        const selected =
                                            build[
                                            component.key
                                            ];


                                        const price =
                                            getProductPrice(
                                                selected
                                            );


                                        return (

                                            <div
                                                className="summary-item"
                                                key={
                                                    component.key
                                                }
                                            >

                                                <span>

                                                    {component.name}

                                                </span>


                                                <strong>

                                                    {selected

                                                        ? price > 0

                                                            ? `S/ ${price.toFixed(
                                                                2
                                                            )}`

                                                            : "Seleccionado"

                                                        : "—"}

                                                </strong>

                                            </div>

                                        );

                                    }

                                )}

                            </div>

                        </div>


                        {/* =================================
                            DESGLOSE
                        ================================= */}

                        <div className="summary-price-breakdown">

                            <div>

                                <span>

                                    PC

                                </span>


                                <strong>

                                    S/ {mainTotal.toFixed(2)}

                                </strong>

                            </div>


                            <div>

                                <span>

                                    Opcionales

                                </span>


                                <strong>

                                    S/ {optionalTotal.toFixed(2)}

                                </strong>

                            </div>

                        </div>


                        {/* =================================
                            TOTAL
                        ================================= */}

                        <div className="summary-total">

                            <span>

                                Precio estimado

                            </span>


                            <strong>

                                S/ {total.toFixed(2)}

                            </strong>

                        </div>


                        {/* =================================
                            POWER
                        ================================= */}

                        <div
                            className={`power-estimate ${psuStatus === "insufficient"
                                    ? "power-estimate-error"
                                    : ""
                                }`}
                        >

                            <div className="power-estimate-header">

                                <span>

                                    ⚡ Consumo estimado

                                </span>


                                <strong>

                                    {powerConsumption}W

                                </strong>

                            </div>


                            {powerConsumption > 0 ? (

                                <>

                                    {build.psu ? (

                                        <div className="power-psu-info">

                                            <div>

                                                <span>

                                                    Fuente seleccionada

                                                </span>


                                                <strong>

                                                    {psuWattage > 0
                                                        ? `${psuWattage}W`
                                                        : "Consultar"}

                                                </strong>

                                            </div>


                                            {psuWattage > 0 && (

                                                <div
                                                    className={
                                                        psuMargin >= 0
                                                            ? "psu-margin-ok"
                                                            : "psu-margin-error"
                                                    }
                                                >

                                                    <span>

                                                        {psuMargin >= 0
                                                            ? "Margen disponible"
                                                            : "Déficit de potencia"}

                                                    </span>


                                                    <strong>

                                                        {Math.abs(
                                                            psuMargin
                                                        )}W

                                                    </strong>

                                                </div>

                                            )}

                                        </div>

                                    ) : (

                                        <p>

                                            Selecciona una fuente de poder
                                            para verificar si tiene la
                                            capacidad suficiente.

                                        </p>

                                    )}

                                </>

                            ) : (

                                <p>

                                    Calcularemos el consumo cuando
                                    seleccionemos los componentes.

                                </p>

                            )}


                            {psuStatus === "insufficient" && (

                                <div className="power-warning">

                                    ⚠ La fuente seleccionada no tiene
                                    suficiente potencia para esta configuración.

                                </div>

                            )}

                        </div>


                        {/* =================================
                            FINALIZAR
                        ================================= */}

                        <button

                            className="finish-build-button"

                            disabled={
                                !isCompatible ||
                                selectedMainCount < 8
                            }

                        >

                            Revisar configuración →

                        </button>


                    </aside>


                </section>


                {/* =========================================
                    CONSEJO
                ========================================= */}

                <section className="builder-tip">

                    <div className="tip-icon">

                        💡

                    </div>


                    <div>

                        <strong>

                            Construye con confianza

                        </strong>


                        <p>

                            ArmaTuPC verificará la compatibilidad
                            entre tus componentes antes de finalizar
                            tu configuración.

                        </p>

                    </div>

                </section>


            </main>

        </div>

    );
}


export default Builder;