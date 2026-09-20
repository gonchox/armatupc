// =========================================================
// PRODUCT SELECTOR
// =========================================================

import {
    useEffect,
    useMemo,
    useRef,
    useState
} from "react";

import Footer from "../components/Footer";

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
    //
    // Este ref bloquea inmediatamente una segunda ejecución
    // de handleSelectOffer antes de navegar al Builder.
    //
    // Es especialmente útil si el evento "Elegir" termina
    // ejecutándose dos veces por cualquier motivo.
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
    // PRODUCTOS ORDENADOS
    // =========================================================

    const sortedProducts =
        useMemo(
            () =>
                sortProducts(
                    products,
                    sortConfig,
                    columns
                ),
            [
                products,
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
                //
                // Al abrir las ofertas de un nuevo producto
                // liberamos cualquier bloqueo anterior.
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
                            products.length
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
                            products.length
                        }

                        componentName={
                            componentName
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

                        ) : products.length === 0 ? (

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