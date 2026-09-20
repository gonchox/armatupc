// =========================================================
// PRODUCT SELECTOR
// =========================================================

import {
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import Footer
    from "../components/Footer";

import {
    useNavigate,
    useParams
} from "react-router-dom";


// =========================================================
// HEADER
// =========================================================

import Header
    from "../components/Header";


// =========================================================
// SERVICES
// =========================================================

import {
    getProductComparison
} from "../services/productService";


// =========================================================
// CONFIG
// =========================================================

import {
    categoryColumns
} from "../config/productColumns";

import {
    componentCategories
} from "../config/productSelectorConfig";


// =========================================================
// STYLES
// =========================================================

import "../styles/ProductSelector.css";
import "../styles/ProductOffersModal.css";


// =========================================================
// COMPONENTS
// =========================================================

import ProductSelectorHeader
    from "../components/productSelector/ProductSelectorHeader";

import ProductSelectorToolbar
    from "../components/productSelector/ProductSelectorToolbar";

import ProductSelectorTable
    from "../components/productSelector/ProductSelectorTable";

import ProductSelectorEmpty
    from "../components/productSelector/ProductSelectorEmpty";

import ProductOffersModal
    from "../components/productSelector/ProductOffersModal";


// =========================================================
// UTILS
// =========================================================

import {
    sortProducts,
    getSortIndicator
} from "../utils/productSelector/productSelectorSort";

import {
    loadProductSelectorData,
    searchProductSelectorProducts
} from "../utils/productSelector/productSelectorData";

import {
    navigateToBuilder
} from "../utils/productSelector/productSelectorNavigation";


// =========================================================
// COMPONENTE PRINCIPAL
// =========================================================

function ProductSelector() {

    const {
        type
    } = useParams();


    const navigate =
        useNavigate();


    // =========================================================
    // STATE
    // =========================================================

    const [
        products,
        setProducts
    ] = useState([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        error,
        setError
    ] = useState("");


    const [
        search,
        setSearch
    ] = useState("");


    const [
        category,
        setCategory
    ] = useState(null);


    const [
        sortConfig,
        setSortConfig
    ] = useState({

        key: null,

        direction: "asc"

    });


    // =========================================================
    // FILTROS
    // =========================================================

    const [
        selectedFilters,
        setSelectedFilters
    ] = useState({});


    // =========================================================
    // PRODUCTO SELECCIONADO
    // =========================================================

    const [
        selectedProduct,
        setSelectedProduct
    ] = useState(null);


    // =========================================================
    // OFERTAS
    // =========================================================

    const [
        selectedProductOffers,
        setSelectedProductOffers
    ] = useState([]);


    const [
        offersLoading,
        setOffersLoading
    ] = useState(false);


    const [
        offersError,
        setOffersError
    ] = useState("");


    // =========================================================
    // EVITAR DOBLE SELECCIÓN DE OFERTA
    // =========================================================

    const selectingOfferRef =
        useRef(false);


    // =========================================================
    // COMPONENTE ACTUAL
    // =========================================================

    const component =
        componentCategories[type] || {

            name: "Producto",

            slug: ""

        };


    const componentName =
        component.name;


    // =========================================================
    // COLUMNAS
    // =========================================================

    const columns =
        categoryColumns[
        component.slug
        ] || [];


    // =========================================================
    // CARGA INICIAL
    // =========================================================

    useEffect(
        () => {

            let cancelled =
                false;


            const loadProducts =
                async () => {

                    try {

                        setLoading(
                            true
                        );


                        setError(
                            ""
                        );


                        setSortConfig({

                            key: null,

                            direction: "asc"

                        });


                        // Limpiar filtros al cambiar
                        // de categoría.

                        setSelectedFilters(
                            {}
                        );


                        const result =
                            await loadProductSelectorData(
                                component.slug
                            );


                        if (
                            cancelled
                        ) {

                            return;

                        }


                        setCategory(
                            result.category
                        );


                        setProducts(
                            result.products
                        );


                    } catch (
                    err
                    ) {

                        if (
                            cancelled
                        ) {

                            return;

                        }


                        console.error(
                            "Error obteniendo productos:",
                            err
                        );


                        setError(

                            err.message ||

                            "No se pudieron obtener los productos."

                        );


                        setCategory(
                            null
                        );


                        setProducts(
                            []
                        );


                    } finally {

                        if (
                            !cancelled
                        ) {

                            setLoading(
                                false
                            );

                        }

                    }

                };


            loadProducts();


            return () => {

                cancelled =
                    true;

            };

        },
        [
            type,
            component.slug
        ]
    );


    // =========================================================
    // BUSCAR
    // =========================================================

    const handleSearch =
        async (
            event
        ) => {

            event.preventDefault();


            if (
                !category
            ) {

                return;

            }


            try {

                setLoading(
                    true
                );


                setError(
                    ""
                );


                setSortConfig({

                    key: null,

                    direction: "asc"

                });


                const productsWithPrices =
                    await searchProductSelectorProducts(

                        category.id,

                        search

                    );


                setProducts(
                    productsWithPrices
                );


            } catch (
            err
            ) {

                console.error(
                    "Error buscando productos:",
                    err
                );


                setError(
                    "No se pudieron buscar los productos."
                );


                setProducts(
                    []
                );


            } finally {

                setLoading(
                    false
                );

            }

        };


    // =========================================================
    // OBTENER VALOR DE PRODUCTO PARA FILTRO
    // =========================================================

    const getProductFilterValue =
        (
            product,
            key
        ) => {

            if (
                key === "price"
            ) {

                return Number(
                    product?.bestPrice?.price ??
                    product?.price ??
                    NaN
                );

            }


            return (
                product?.specifications?.[key] ??
                product?.[key] ??
                null
            );

        };


    // =========================================================
    // NORMALIZAR VALOR
    // =========================================================

    const normalizeFilterValue =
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
                )
                    .trim()
                    .toLowerCase();

            }


            return String(
                value
            )
                .trim()
                .toLowerCase();

        };


    // =========================================================
    // FILTRADO DE PRODUCTOS
    // =========================================================

    const filteredProducts =
        useMemo(
            () => {

                const activeFilters =
                    Object.entries(
                        selectedFilters
                    ).filter(
                        (
                            [
                                ,
                                values
                            ]
                        ) =>
                            values &&
                            values.length > 0
                    );


                if (
                    activeFilters.length === 0
                ) {

                    return products;

                }


                return products.filter(
                    (product) => {

                        return activeFilters.every(
                            (
                                [
                                    filterKey,
                                    selectedValues
                                ]
                            ) => {

                                const productValue =
                                    getProductFilterValue(
                                        product,
                                        filterKey
                                    );


                                // =================================================
                                // PRECIO
                                // =================================================

                                if (
                                    filterKey === "price"
                                ) {

                                    const price =
                                        Number(
                                            productValue
                                        );


                                    if (
                                        !Number.isFinite(
                                            price
                                        )
                                    ) {

                                        return false;

                                    }


                                    const prices =
                                        products
                                            .map(
                                                item =>
                                                    Number(
                                                        getProductFilterValue(
                                                            item,
                                                            "price"
                                                        )
                                                    )
                                            )
                                            .filter(
                                                value =>
                                                    Number.isFinite(
                                                        value
                                                    )
                                            );


                                    if (
                                        prices.length === 0
                                    ) {

                                        return false;

                                    }


                                    const min =
                                        Math.min(
                                            ...prices
                                        );


                                    const max =
                                        Math.max(
                                            ...prices
                                        );


                                    const step =
                                        (
                                            max - min
                                        ) / 4;


                                    return selectedValues.some(
                                        (
                                            range
                                        ) => {

                                            if (
                                                range ===
                                                "all"
                                            ) {

                                                return (
                                                    price ===
                                                    min
                                                );

                                            }


                                            if (
                                                range ===
                                                "range-1"
                                            ) {

                                                return (
                                                    price >= min &&
                                                    price <=
                                                    min + step
                                                );

                                            }


                                            if (
                                                range ===
                                                "range-2"
                                            ) {

                                                return (
                                                    price >
                                                    min + step &&
                                                    price <=
                                                    min + step * 2
                                                );

                                            }


                                            if (
                                                range ===
                                                "range-3"
                                            ) {

                                                return (
                                                    price >
                                                    min + step * 2 &&
                                                    price <=
                                                    min + step * 3
                                                );

                                            }


                                            if (
                                                range ===
                                                "range-4"
                                            ) {

                                                return (
                                                    price >
                                                    min + step * 3
                                                );

                                            }


                                            return false;

                                        }
                                    );

                                }


                                // =================================================
                                // FILTROS NORMALES
                                // =================================================

                                const normalizedProductValue =
                                    normalizeFilterValue(
                                        productValue
                                    );


                                return selectedValues.some(
                                    (
                                        selectedValue
                                    ) =>
                                        normalizedProductValue ===
                                        normalizeFilterValue(
                                            selectedValue
                                        )
                                );

                            }
                        );

                    }
                );

            },
            [
                products,
                selectedFilters
            ]
        );


    // =========================================================
    // ORDENAMIENTO
    // =========================================================

    const handleSort =
        (
            key
        ) => {

            setSortConfig(
                (
                    current
                ) => {

                    if (
                        current.key ===
                        key
                    ) {

                        return {

                            key,

                            direction:
                                current.direction ===
                                    "asc"

                                    ? "desc"

                                    : "asc"

                        };

                    }


                    return {

                        key,

                        direction:
                            "asc"

                    };

                }
            );

        };


    // =========================================================
    // PRODUCTOS FILTRADOS Y ORDENADOS
    // =========================================================

    const sortedProducts =
        useMemo(
            () =>
                sortProducts(
                    filteredProducts,
                    sortConfig,
                    columns
                ),
            [
                filteredProducts,
                sortConfig,
                columns
            ]
        );


    // =========================================================
    // ABRIR OFERTAS
    // =========================================================

    const handleOpenOffers =
        async (
            product
        ) => {

            try {

                console.log(
                    "Abriendo ofertas para:",
                    product
                );


                // =================================================
                // NUEVA SELECCIÓN
                // =================================================

                selectingOfferRef.current =
                    false;


                setSelectedProduct(
                    product
                );


                setSelectedProductOffers(
                    []
                );


                setOffersError(
                    ""
                );


                setOffersLoading(
                    true
                );


                const data =
                    await getProductComparison(
                        product.slug
                    );


                console.log(
                    "Comparación del producto:",
                    data
                );


                setSelectedProductOffers(
                    data?.listings || []
                );


            } catch (
            err
            ) {

                console.error(
                    "Error obteniendo ofertas:",
                    err
                );


                setOffersError(
                    "No se pudieron cargar las ofertas."
                );


            } finally {

                setOffersLoading(
                    false
                );

            }

        };


    // =========================================================
    // CERRAR OFERTAS
    // =========================================================

    const handleCloseOffers =
        () => {

            // =================================================
            // LIBERAR BLOQUEO
            // =================================================

            selectingOfferRef.current =
                false;


            setSelectedProduct(
                null
            );


            setSelectedProductOffers(
                []
            );


            setOffersError(
                ""
            );


            setOffersLoading(
                false
            );

        };


    // =========================================================
    // SELECCIONAR OFERTA
    // =========================================================

    const handleSelectOffer =
        (
            offer
        ) => {

            // =================================================
            // EVITAR DOBLE EJECUCIÓN
            // =================================================

            if (
                selectingOfferRef.current
            ) {

                console.log(
                    "Selección de oferta ya procesada. Ignorando duplicado."
                );

                return;

            }


            // =================================================
            // BLOQUEAR INMEDIATAMENTE
            // =================================================

            selectingOfferRef.current =
                true;


            console.log(
                "Seleccionando oferta:",
                offer
            );


            console.log(
                "Producto seleccionado:",
                selectedProduct
            );


            // =================================================
            // NAVEGAR AL BUILDER
            // =================================================

            navigateToBuilder(

                navigate,

                selectedProduct,

                type,

                offer

            );

        };


    // =========================================================
    // RENDER
    // =========================================================

    return (

        <>

            {/* =================================================
                HEADER GLOBAL
            ================================================= */}

            <Header />


            {/* =================================================
                PRODUCT SELECTOR
            ================================================= */}

            <main
                className="selector-page"
            >

                <div
                    className="selector-container"
                >


                    {/* =================================================
                        HEADER DEL SELECTOR
                    ================================================= */}

                    <ProductSelectorHeader
                        componentName={
                            componentName
                        }
                        productsCount={
                            filteredProducts.length
                        }
                    />


                    {/* =================================================
                        TOOLBAR
                    ================================================= */}

                    <ProductSelectorToolbar

                        loading={
                            loading
                        }

                        productsCount={
                            filteredProducts.length
                        }

                        componentName={
                            componentName
                        }

                        filters={
                            component.filters || []
                        }

                        products={
                            products
                        }

                        selectedFilters={
                            selectedFilters
                        }

                        onFiltersChange={
                            setSelectedFilters
                        }

                        onClearFilters={
                            () =>
                                setSelectedFilters(
                                    {}
                                )
                        }

                        search={
                            search
                        }

                        onSearchChange={
                            (
                                event
                            ) =>
                                setSearch(
                                    event.target.value
                                )
                        }

                        onSearch={
                            handleSearch
                        }

                    />


                    {/* =================================================
                        CATEGORÍA
                    ================================================= */}

                    {
                        category && (

                            <div
                                className="selected-category"
                            >

                                Categoría:

                                {" "}

                                <strong>

                                    {
                                        category.name
                                    }

                                </strong>

                            </div>

                        )
                    }


                    {/* =================================================
                        ERROR
                    ================================================= */}

                    {
                        error && (

                            <div
                                className="selector-error"
                            >

                                {
                                    error
                                }

                            </div>

                        )
                    }


                    {/* =================================================
                        CONTENIDO
                    ================================================= */}

                    {
                        loading ? (

                            <div
                                className="selector-loading"
                            >

                                <div
                                    className="selector-spinner"
                                ></div>


                                <p>

                                    Cargando productos...

                                </p>

                            </div>

                        ) : filteredProducts.length === 0 ? (

                            <ProductSelectorEmpty />

                        ) : (

                            <ProductSelectorTable

                                products={
                                    sortedProducts
                                }

                                columns={
                                    columns
                                }

                                onSort={
                                    handleSort
                                }

                                getSortIndicator={
                                    (
                                        key
                                    ) =>
                                        getSortIndicator(
                                            key,
                                            sortConfig
                                        )
                                }

                                onAdd={
                                    (
                                        product
                                    ) =>
                                        handleOpenOffers(
                                            product
                                        )
                                }

                            />

                        )
                    }


                    {/* =================================================
                        MODAL DE OFERTAS
                    ================================================= */}

                    <ProductOffersModal

                        product={
                            selectedProduct
                        }

                        offers={
                            selectedProductOffers
                        }

                        loading={
                            offersLoading
                        }

                        error={
                            offersError
                        }

                        onClose={
                            handleCloseOffers
                        }

                        onSelectOffer={
                            handleSelectOffer
                        }

                    />

                </div>

            </main>

            <Footer />

        </>

    );

}


export default ProductSelector;