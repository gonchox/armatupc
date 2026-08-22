import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { categoryColumns } from "../config/productColumns";

import {
    getCategories,
    getProductsByCategory,
    getBestPrice
} from "../services/productService";

import "../styles/ProductSelector.css";


/* =========================================================
   COMPONENTES DEL BUILDER
========================================================= */

const componentCategories = {

    cpu: {
        name: "CPU",
        slug: "cpu"
    },

    "cpu-cooler": {
        name: "REFRIGERACION CPU",
        slug: "refrigeración_cpu"
    },

    motherboard: {
        name: "Motherboard",
        slug: "motherboard"
    },

    memoria: {
        name: "Memoria",
        slug: "ram"
    },

    storage: {
        name: "Almacenamiento",
        slug: "almacenamiento"
    },

    "video-card": {
        name: "Video Card",
        slug: "gpu"
    },

    case: {
        name: "Case",
        slug: "case"
    },

    "power-supply": {
        name: "Power Supply",
        slug: "psu"
    },

    monitor: {
        name: "Monitor",
        slug: "monitor"
    },

    teclado: {
        name: "Teclado",
        slug: "teclado"
    },

    mouse: {
        name: "Mouse",
        slug: "mouse"
    },

    "estabilizador-ups": {
        name: "UPS",
        slug: "ups"
    }

};


/* =========================================================
   OBTENER VALOR DE SPECIFICATIONS
========================================================= */

const getSpecificationValue = (product, key) => {

    if (!product?.specifications) {
        return null;
    }

    return product.specifications[key] ?? null;

};


/* =========================================================
   EXTRAER NÚMERO
========================================================= */

const extractNumber = (value) => {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return null;
    }

    if (typeof value === "number") {
        return value;
    }

    const match = String(value)
        .replace(",", ".")
        .match(/-?\d+(\.\d+)?/);

    return match
        ? Number(match[0])
        : null;

};


/* =========================================================
   FORMATEAR ESPECIFICACIÓN
========================================================= */

const formatSpecification = (value) => {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return "—";
    }

    if (Array.isArray(value)) {
        return value.join(", ");
    }

    if (typeof value === "object") {
        return JSON.stringify(value);
    }

    if (typeof value === "boolean") {
        return value ? "Sí" : "No";
    }

    return String(value);

};


/* =========================================================
   COMPONENTE PRINCIPAL
========================================================= */

function ProductSelector() {

    const { type } = useParams();

    const navigate = useNavigate();


    /* =====================================================
       STATE
    ===================================================== */

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState(null);

    const [sortConfig, setSortConfig] = useState({

        key: null,

        direction: "asc"

    });


    /* =====================================================
       COMPONENTE ACTUAL
    ===================================================== */

    const component =
        componentCategories[type] || {

            name: "Producto",

            slug: ""

        };


    const componentName =
        component.name;


    /* =====================================================
       COLUMNAS
    ===================================================== */

    const columns =
        categoryColumns[component.slug] || [];


    /* =====================================================
       CARGAR MEJORES PRECIOS
    ===================================================== */

    const loadBestPrices = async (productsList) => {

        const productsWithPrices =
            await Promise.all(

                productsList.map(
                    async (product) => {

                        try {

                            const bestPrice =
                                await getBestPrice(
                                    product.id
                                );


                            console.log(
                                `Mejor precio de ${product.name}:`,
                                bestPrice
                            );


                            return {

                                ...product,

                                bestPrice

                            };

                        } catch (error) {

                            console.error(
                                `Error obteniendo precio de ${product.name}:`,
                                error
                            );


                            return {

                                ...product,

                                bestPrice: null

                            };

                        }

                    }
                )

            );


        return productsWithPrices;

    };


    /* =====================================================
       CARGAR CATEGORÍA Y PRODUCTOS
    ===================================================== */

    useEffect(() => {

        const loadProducts = async () => {

            try {

                setLoading(true);

                setError("");

                setSortConfig({

                    key: null,

                    direction: "asc"

                });


                /* =========================================
                   OBTENER CATEGORÍAS
                ========================================= */

                const categories =
                    await getCategories();


                console.log(
                    "Categorías:",
                    categories
                );


                /* =========================================
                   ENCONTRAR CATEGORÍA
                ========================================= */

                const foundCategory =
                    categories.find(

                        (item) =>

                            item.slug
                                ?.trim()
                                .toLowerCase() ===

                            component.slug
                                .trim()
                                .toLowerCase()

                    );


                if (!foundCategory) {

                    throw new Error(

                        `No se encontró la categoría "${componentName}".`

                    );

                }


                console.log(
                    "Categoría seleccionada:",
                    foundCategory
                );


                setCategory(
                    foundCategory
                );


                /* =========================================
                   OBTENER PRODUCTOS
                ========================================= */

                const data =
                    await getProductsByCategory({

                        category:
                            foundCategory.id,

                        page: 0,

                        size: 20,

                        sort: "name",

                        direction: "asc"

                    });


                console.log(
                    "Productos de categoría:",
                    data
                );


                const productsData =
                    data?.content || [];


                /* =========================================
                   OBTENER PRECIOS
                ========================================= */

                const productsWithPrices =
                    await loadBestPrices(
                        productsData
                    );


                console.log(
                    "Productos con precios:",
                    productsWithPrices
                );


                setProducts(
                    productsWithPrices
                );


            } catch (err) {

                console.error(
                    "Error obteniendo productos:",
                    err
                );


                setError(

                    err.message ||
                    "No se pudieron obtener los productos."

                );


                setProducts([]);


            } finally {

                setLoading(false);

            }

        };


        loadProducts();

    }, [type]);


    /* =====================================================
       BUSCAR
    ===================================================== */

    const handleSearch = async (event) => {

        event.preventDefault();


        if (!category) {
            return;
        }


        try {

            setLoading(true);

            setError("");

            setSortConfig({

                key: null,

                direction: "asc"

            });


            const data =
                await getProductsByCategory({

                    category:
                        category.id,

                    query:
                        search.trim() || undefined,

                    page: 0,

                    size: 20,

                    sort: "name",

                    direction: "asc"

                });


            console.log(
                "Resultado de búsqueda:",
                data
            );


            const productsData =
                data?.content || [];


            const productsWithPrices =
                await loadBestPrices(
                    productsData
                );


            setProducts(
                productsWithPrices
            );


        } catch (err) {

            console.error(
                "Error buscando productos:",
                err
            );


            setError(
                "No se pudieron buscar los productos."
            );


            setProducts([]);


        } finally {

            setLoading(false);

        }

    };


    /* =====================================================
       ORDENAMIENTO
    ===================================================== */

    const handleSort = (key) => {

        setSortConfig(
            (current) => {

                if (
                    current.key === key
                ) {

                    return {

                        key,

                        direction:
                            current.direction === "asc"
                                ? "desc"
                                : "asc"

                    };

                }


                return {

                    key,

                    direction: "asc"

                };

            }
        );

    };


    /* =====================================================
       OBTENER TIPO DE COLUMNA
    ===================================================== */

    const getColumnType = (key) => {

        if (key === "name") {
            return "text";
        }

        if (key === "price") {
            return "number";
        }

        const column =
            columns.find(
                (item) =>
                    item.key === key
            );


        return column?.type || "text";

    };


    /* =====================================================
       PRODUCTOS ORDENADOS
    ===================================================== */

    const sortedProducts = useMemo(() => {

        if (!sortConfig.key) {

            return products;

        }


        const type =
            getColumnType(
                sortConfig.key
            );


        return [...products].sort(
            (a, b) => {

                let valueA = null;

                let valueB = null;


                /* =========================================
                   NOMBRE
                ========================================= */

                if (
                    sortConfig.key === "name"
                ) {

                    valueA =
                        a.name || "";

                    valueB =
                        b.name || "";

                }


                /* =========================================
                   PRECIO
                ========================================= */

                else if (
                    sortConfig.key === "price"
                ) {

                    valueA =
                        a.bestPrice?.price != null
                            ? Number(
                                a.bestPrice.price
                            )
                            : null;


                    valueB =
                        b.bestPrice?.price != null
                            ? Number(
                                b.bestPrice.price
                            )
                            : null;

                }


                /* =========================================
                   SPECIFICATIONS
                ========================================= */

                else {

                    valueA =
                        getSpecificationValue(
                            a,
                            sortConfig.key
                        );


                    valueB =
                        getSpecificationValue(
                            b,
                            sortConfig.key
                        );

                }


                /* =========================================
                   VACÍOS AL FINAL
                ========================================= */

                if (
                    valueA === null ||
                    valueA === undefined ||
                    valueA === ""
                ) {

                    return 1;

                }


                if (
                    valueB === null ||
                    valueB === undefined ||
                    valueB === ""
                ) {

                    return -1;

                }


                /* =========================================
                   NÚMEROS
                ========================================= */

                if (
                    type === "number"
                ) {

                    const numberA =
                        extractNumber(
                            valueA
                        );


                    const numberB =
                        extractNumber(
                            valueB
                        );


                    if (
                        numberA === null
                    ) {

                        return 1;

                    }


                    if (
                        numberB === null
                    ) {

                        return -1;

                    }


                    return sortConfig.direction === "asc"

                        ? numberA - numberB

                        : numberB - numberA;

                }


                /* =========================================
                   TEXTO
                ========================================= */

                return sortConfig.direction === "asc"

                    ? String(valueA).localeCompare(
                        String(valueB),
                        "es",
                        {
                            numeric: true,
                            sensitivity: "base"
                        }
                    )

                    : String(valueB).localeCompare(
                        String(valueA),
                        "es",
                        {
                            numeric: true,
                            sensitivity: "base"
                        }
                    );

            }
        );

    }, [
        products,
        sortConfig,
        columns
    ]);


    /* =====================================================
       AGREGAR PRODUCTO AL BUILDER
    ===================================================== */

    const handleAdd = (product) => {

        console.log(
            "Producto seleccionado:",
            product
        );


        const bestPrice =
            product.bestPrice || {};


        /*
         * IMPORTANTE:
         *
         * Aquí NO hacemos ninguna validación
         * de compatibilidad.
         *
         * El usuario puede agregar cualquier
         * componente.
         *
         * La compatibilidad se revisará después
         * dentro del Builder.
         */

        const selectedProduct = {

            ...product,


            /* =============================================
               INFORMACIÓN COMERCIAL
            ============================================= */

            price:
                bestPrice.price ?? null,

            currency:
                bestPrice.currency ?? "PEN",


            /* =============================================
               TIENDA
            ============================================= */

            storeId:
                bestPrice.storeId ?? null,

            storeName:
                bestPrice.storeName ?? null,


            /* =============================================
               DISPONIBILIDAD
            ============================================= */

            availability:
                bestPrice.availability ??
                bestPrice.stockStatus ??
                null,


            /* =============================================
               URL DEL PRODUCTO
            ============================================= */

            productUrl:
                bestPrice.productUrl ??
                bestPrice.url ??
                null,


            /* =============================================
               PRECIO COMPLETO
            ============================================= */

            bestPrice:
                bestPrice

        };


        console.log(
            "Producto enviado al Builder:",
            selectedProduct
        );


        navigate(
            "/builder",
            {

                state: {

                    selectedProduct,

                    componentType:
                        type

                }

            }
        );

    };


    /* =====================================================
       INDICADOR DE ORDEN
    ===================================================== */

    const getSortIndicator = (key) => {

        if (
            sortConfig.key !== key
        ) {

            return "↕";

        }


        return sortConfig.direction === "asc"

            ? "↑"

            : "↓";

    };


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <main className="selector-page">

            <div className="selector-container">


                {/* =========================================
                    HEADER
                ========================================= */}

                <div className="selector-header">

                    <span className="selector-label">

                        ARMA TU PC

                    </span>


                    <h1>

                        Elige un {componentName}

                    </h1>


                    <p>

                        Selecciona el{" "}

                        {componentName.toLowerCase()}

                        {" "}que quieres agregar a tu configuración.

                    </p>

                </div>


                {/* =========================================
                    TOOLBAR
                ========================================= */}

                <section className="selector-toolbar">

                    <div className="products-count">

                        {loading

                            ? "Buscando productos..."

                            : `${products.length} productos encontrados`

                        }

                    </div>


                    <form

                        className="selector-search"

                        onSubmit={
                            handleSearch
                        }

                    >

                        <input

                            type="text"

                            placeholder={
                                `Buscar ${componentName.toLowerCase()}...`
                            }

                            value={
                                search
                            }

                            onChange={
                                (event) =>
                                    setSearch(
                                        event.target.value
                                    )
                            }

                        />


                        <button
                            type="submit"
                        >

                            🔍

                        </button>

                    </form>

                </section>


                {/* =========================================
                    CATEGORÍA
                ========================================= */}

                {category && (

                    <div className="selected-category">

                        Categoría:

                        {" "}

                        <strong>

                            {category.name}

                        </strong>

                    </div>

                )}


                {/* =========================================
                    ERROR
                ========================================= */}

                {error && (

                    <div className="selector-error">

                        {error}

                    </div>

                )}


                {/* =========================================
                    LOADING
                ========================================= */}

                {loading ? (

                    <div className="selector-loading">

                        <div className="selector-spinner"></div>

                        <p>

                            Cargando productos...

                        </p>

                    </div>

                ) : products.length === 0 ? (

                    <div className="selector-empty">

                        <div>
                            🔎
                        </div>


                        <h2>

                            No encontramos productos

                        </h2>


                        <p>

                            Intenta realizar otra búsqueda.

                        </p>

                    </div>

                ) : (

                    /* =====================================
                       TABLA
                    ===================================== */

                    <div className="selector-table-wrapper">

                        <table className="selector-table">

                            <thead>

                                <tr>

                                    {/* IMAGEN */}

                                    <th
                                        className="product-image-column"
                                    >

                                        Imagen

                                    </th>


                                    {/* NOMBRE */}

                                    <th

                                        className="sortable"

                                        onClick={() =>
                                            handleSort(
                                                "name"
                                            )
                                        }

                                    >

                                        Nombre

                                        <span>

                                            {
                                                getSortIndicator(
                                                    "name"
                                                )
                                            }

                                        </span>

                                    </th>


                                    {/* ESPECIFICACIONES */}

                                    {columns.map(
                                        (column) => (

                                            <th

                                                key={
                                                    column.key
                                                }

                                                className="sortable"

                                                onClick={() =>
                                                    handleSort(
                                                        column.key
                                                    )
                                                }

                                            >

                                                {
                                                    column.label
                                                }

                                                <span>

                                                    {
                                                        getSortIndicator(
                                                            column.key
                                                        )
                                                    }

                                                </span>

                                            </th>

                                        )
                                    )}


                                    {/* PRECIO */}

                                    <th

                                        className="sortable price-column"

                                        onClick={() =>
                                            handleSort(
                                                "price"
                                            )
                                        }

                                    >

                                        Precio

                                        <span>

                                            {
                                                getSortIndicator(
                                                    "price"
                                                )
                                            }

                                        </span>

                                    </th>


                                    {/* ACCIÓN */}

                                    <th>

                                        Acción

                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {sortedProducts.map(
                                    (product) => (

                                        <tr

                                            key={
                                                product.id
                                            }

                                            className="selector-table-row"

                                        >

                                            {/* =================================
                                                IMAGEN
                                            ================================= */}

                                            <td>

                                                <div
                                                    className="selector-table-image"
                                                >

                                                    {product.imageUrl ? (

                                                        <img

                                                            src={
                                                                product.imageUrl
                                                            }

                                                            alt={
                                                                product.name
                                                            }

                                                        />

                                                    ) : (

                                                        <span>

                                                            —

                                                        </span>

                                                    )}

                                                </div>

                                            </td>


                                            {/* =================================
                                                PRODUCTO
                                            ================================= */}

                                            <td>

                                                <div
                                                    className="selector-product-name"
                                                >

                                                    <strong>

                                                        {
                                                            product.name
                                                        }

                                                    </strong>


                                                    {product.brandName && (

                                                        <span>

                                                            {
                                                                product.brandName
                                                            }

                                                        </span>

                                                    )}


                                                    {product.sku && (

                                                        <small>

                                                            SKU:{" "}

                                                            {
                                                                product.sku
                                                            }

                                                        </small>

                                                    )}

                                                </div>

                                            </td>


                                            {/* =================================
                                                ESPECIFICACIONES
                                            ================================= */}

                                            {columns.map(
                                                (column) => (

                                                    <td

                                                        key={
                                                            column.key
                                                        }

                                                    >

                                                        {
                                                            formatSpecification(
                                                                getSpecificationValue(
                                                                    product,
                                                                    column.key
                                                                )
                                                            )
                                                        }

                                                    </td>

                                                )
                                            )}


                                            {/* =================================
                                                PRECIO
                                            ================================= */}

                                            <td
                                                className="price-column"
                                            >

                                                <div
                                                    className="selector-table-price"
                                                >

                                                    {
                                                        product.bestPrice?.price != null

                                                            ? (

                                                                <>

                                                                    <strong>

                                                                        S/{" "}

                                                                        {
                                                                            Number(
                                                                                product
                                                                                    .bestPrice
                                                                                    .price
                                                                            ).toFixed(2)
                                                                        }

                                                                    </strong>


                                                                    {product.bestPrice.storeName && (

                                                                        <span>

                                                                            {
                                                                                product
                                                                                    .bestPrice
                                                                                    .storeName
                                                                            }

                                                                        </span>

                                                                    )}

                                                                </>

                                                            )

                                                            : (

                                                                <strong>

                                                                    Sin precio

                                                                </strong>

                                                            )

                                                    }

                                                </div>

                                            </td>


                                            {/* =================================
                                                ADD
                                            ================================= */}

                                            <td>

                                                <button

                                                    type="button"

                                                    className="selector-add-button"

                                                    onClick={() =>
                                                        handleAdd(
                                                            product
                                                        )
                                                    }

                                                >

                                                    Add

                                                </button>

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </main>

    );

}


export default ProductSelector;