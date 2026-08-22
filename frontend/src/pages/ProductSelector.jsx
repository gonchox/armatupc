import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";


import {
    categoryColumns
} from "../config/productColumns";


import {
    componentCategories
} from "../config/productSelectorConfig";


import "../styles/ProductSelector.css";


import ProductSelectorHeader
    from "../components/productSelector/ProductSelectorHeader";


import ProductSelectorToolbar
    from "../components/productSelector/ProductSelectorToolbar";


import ProductSelectorTable
    from "../components/productSelector/ProductSelectorTable";


import ProductSelectorEmpty
    from "../components/productSelector/ProductSelectorEmpty";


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


    // =====================================================
    // STATE
    // =====================================================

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


    // =====================================================
    // COMPONENTE ACTUAL
    // =====================================================

    const component =
        componentCategories[type] || {

            name: "Producto",

            slug: ""

        };


    const componentName =
        component.name;


    // =====================================================
    // COLUMNAS
    // =====================================================

    const columns =
        categoryColumns[
        component.slug
        ] || [];


    // =====================================================
    // CARGA INICIAL
    // =====================================================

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


    // =====================================================
    // BUSCAR
    // =====================================================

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


    // =====================================================
    // ORDENAMIENTO
    // =====================================================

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


    // =====================================================
    // PRODUCTOS ORDENADOS
    // =====================================================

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


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <main
            className="selector-page"
        >

            <div
                className="selector-container"
            >


                {/* =================================================
                    HEADER
                ================================================= */}

                <ProductSelectorHeader
                    componentName={
                        componentName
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
                                    navigateToBuilder(
                                        navigate,
                                        product,
                                        type
                                    )
                            }

                        />

                    )
                }

            </div>

        </main>

    );

}


export default ProductSelector;