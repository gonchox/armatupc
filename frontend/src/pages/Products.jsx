import {
    useEffect,
    useRef,
    useState
} from "react";

import Header
    from "../components/Header";

import Footer
    from "../components/Footer";

import {
    useSearchParams,
    useNavigate
} from "react-router-dom";

import {
    getProducts,
    getCategories,
    getBrands,
    getBestPrices
} from "../services/productService";

import ProductFilters
    from "../components/products/ProductFilters";

import ProductsHeader
    from "../components/products/ProductsHeader";

import ProductsSearch
    from "../components/products/ProductsSearch";

import ProductsToolbar
    from "../components/products/ProductsToolbar";

import ProductsGrid
    from "../components/products/ProductsGrid";

import ProductsPagination
    from "../components/products/ProductsPagination";

import ProductsSkeleton
    from "../components/products/ProductsSkeleton";

import ProductEmpty
    from "../components/products/ProductEmpty";

import ProductsError
    from "../components/products/ProductsError";

import ProductsLayout
    from "../components/products/ProductsLayout";

import "../styles/Products.css";


/* =========================================================
   PRODUCTS
   ========================================================= */

function Products() {

    /* =====================================================
       URL / NAVEGACIÓN
    ===================================================== */

    const [
        searchParams,
        setSearchParams
    ] = useSearchParams();

    const navigate =
        useNavigate();

    const query =
        searchParams.get("query") || "";


    /* =====================================================
       ESTADOS
    ===================================================== */

    const [
        searchInput,
        setSearchInput
    ] = useState(query);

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
        totalPages,
        setTotalPages
    ] = useState(0);

    const [
        totalElements,
        setTotalElements
    ] = useState(0);

    const [
        currentPage,
        setCurrentPage
    ] = useState(0);

    const pageSize = 20;


    /* =====================================================
       FILTROS
    ===================================================== */

    const [
        categories,
        setCategories
    ] = useState([]);

    const [
        brands,
        setBrands
    ] = useState([]);

    const [
        selectedCategory,
        setSelectedCategory
    ] = useState(null);

    const [
        selectedBrand,
        setSelectedBrand
    ] = useState(null);

    const [
        minPrice,
        setMinPrice
    ] = useState(null);

    const [
        maxPrice,
        setMaxPrice
    ] = useState(null);

    const [
        available,
        setAvailable
    ] = useState(false);


    /* =====================================================
       CONTEOS DE FILTROS
    ===================================================== */

    const [
        filterTotalElements,
        setFilterTotalElements
    ] = useState(0);

    const [
        categoryCounts,
        setCategoryCounts
    ] = useState({});

    const [
        brandCounts,
        setBrandCounts
    ] = useState({});


    /*
     * IMPORTANTE:
     *
     * Evita volver a cargar los conteos cada vez
     * que categories / brands cambien.
     */
    const filterCountsLoaded =
        useRef(false);


    /* =====================================================
       ORDENAMIENTO
    ===================================================== */

    const [
        sort,
        setSort
    ] = useState("name");

    const [
        direction,
        setDirection
    ] = useState("asc");


    /* =====================================================
       SINCRONIZAR INPUT CON URL
    ===================================================== */

    useEffect(() => {

        setSearchInput(query);

    }, [
        query
    ]);


    /* =====================================================
       CARGAR CATEGORÍAS
    ===================================================== */

    useEffect(() => {

        const loadCategories =
            async () => {

                try {

                    const data =
                        await getCategories();

                    setCategories(
                        Array.isArray(data)
                            ? data
                            : []
                    );

                } catch (err) {

                    console.error(
                        "Error obteniendo categorías:",
                        err
                    );

                    setCategories([]);

                }

            };


        loadCategories();

    }, []);


    /* =====================================================
       CARGAR MARCAS
    ===================================================== */

    useEffect(() => {

        const loadBrands =
            async () => {

                try {

                    const data =
                        await getBrands();

                    setBrands(
                        Array.isArray(data)
                            ? data
                            : []
                    );

                } catch (err) {

                    console.error(
                        "Error obteniendo marcas:",
                        err
                    );

                    setBrands([]);

                }

            };


        loadBrands();

    }, []);


    /* =====================================================
       CARGAR PRODUCTOS + MEJORES PRECIOS
    ===================================================== */

    useEffect(() => {

        const loadProducts =
            async () => {

                try {

                    setLoading(true);

                    setError("");


                    /* =============================================
                       OBTENER PRODUCTOS
                    ============================================= */

                    const response =
                        await getProducts({

                            query:
                                query.trim(),

                            category:
                                selectedCategory,

                            brand:
                                selectedBrand,

                            minPrice:
                                minPrice,

                            maxPrice:
                                maxPrice,

                            available:
                                available,

                            page:
                                currentPage,

                            size:
                                pageSize,

                            sort:
                                sort,

                            direction:
                                direction

                        });


                    const pageProducts =
                        response?.content || [];


                    /* =============================================
                       PAGINACIÓN
                    ============================================= */

                    setTotalPages(
                        response?.totalPages || 0
                    );

                    setTotalElements(
                        response?.totalElements || 0
                    );


                    /* =============================================
                       SIN PRODUCTOS
                    ============================================= */

                    if (
                        pageProducts.length === 0
                    ) {

                        setProducts([]);

                        return;

                    }


                    /* =============================================
                       IDS DE PRODUCTOS
                    ============================================= */

                    const productIds =
                        pageProducts.map(
                            product =>
                                product.id
                        );


                    /* =============================================
                       OBTENER MEJORES PRECIOS
                    ============================================= */

                    let bestPrices = [];

                    try {

                        bestPrices =
                            await getBestPrices(
                                productIds
                            );

                        console.log(
                            "================================="
                        );

                        console.log(
                            "IDS DE PRODUCTOS:",
                            productIds
                        );

                        console.log(
                            "BEST PRICES:",
                            bestPrices
                        );

                        console.log(
                            "================================="
                        );

                    } catch (priceError) {

                        console.error(
                            "Error obteniendo mejores precios:",
                            priceError
                        );

                        bestPrices = [];

                    }


                    /* =============================================
                       MAPA PRODUCT ID → BEST PRICE
                    ============================================= */

                    const bestPriceMap =
                        new Map(
                            bestPrices.map(
                                listing => [
                                    listing.productId,
                                    listing
                                ]
                            )
                        );


                    /* =============================================
                       COMBINAR PRODUCTOS + PRECIOS
                    ============================================= */

                    const productsWithPrices =
                        pageProducts.map(
                            product => ({

                                ...product,

                                bestPrice:
                                    bestPriceMap.get(
                                        product.id
                                    ) || null

                            })
                        );


                    console.log(
                        "Productos con mejores precios:",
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
                        "No se pudieron obtener los productos."
                    );

                    setProducts([]);

                    setTotalPages(0);

                    setTotalElements(0);

                } finally {

                    setLoading(false);

                }

            };


        loadProducts();

    }, [
        query,
        currentPage,
        selectedCategory,
        selectedBrand,
        minPrice,
        maxPrice,
        available,
        sort,
        direction
    ]);


    /* =====================================================
       CARGAR CONTEOS DE CATEGORÍAS Y MARCAS
       
       IMPORTANTE:
       Esto se ejecuta DESPUÉS de la carga inicial
       de productos para no competir con ella.
    ===================================================== */

    useEffect(() => {

        /*
         * Mientras los productos estén cargando,
         * no hacemos las consultas de conteos.
         */
        if (loading) {
            return;
        }


        /*
         * Necesitamos tener categorías y marcas.
         */
        if (
            categories.length === 0 ||
            brands.length === 0
        ) {
            return;
        }


        /*
         * Evitar volver a ejecutar todo el proceso.
         */
        if (filterCountsLoaded.current) {
            return;
        }


        /*
         * Marcamos inmediatamente como cargado
         * antes de iniciar las consultas.
         */
        filterCountsLoaded.current = true;


        const loadFilterCounts =
            async () => {

                console.log(
                    "================================="
                );

                console.log(
                    "CARGANDO CONTEOS DE FILTROS"
                );

                console.log(
                    "================================="
                );


                try {

                    /* =============================================
                       TOTAL GENERAL
                    ============================================= */

                    const totalPromise =
                        getProducts({

                            query: "",

                            category: null,

                            brand: null,

                            minPrice: null,

                            maxPrice: null,

                            available: false,

                            page: 0,

                            size: 1,

                            sort: "name",

                            direction: "asc"

                        });


                    /* =============================================
                       CONTEOS DE CATEGORÍAS
                       
                       Todas las categorías se consultan
                       EN PARALELO.
                    ============================================= */

                    const categoryPromises =
                        categories.map(
                            async (category) => {

                                try {

                                    const response =
                                        await getProducts({

                                            query: "",

                                            category:
                                                category.id,

                                            brand: null,

                                            minPrice: null,

                                            maxPrice: null,

                                            available: false,

                                            page: 0,

                                            size: 1,

                                            sort: "name",

                                            direction: "asc"

                                        });


                                    return {

                                        id:
                                            category.id,

                                        count:
                                            response?.totalElements || 0

                                    };

                                } catch (categoryError) {

                                    console.error(
                                        `Error contando categoría ${category.name}:`,
                                        categoryError
                                    );

                                    return {

                                        id:
                                            category.id,

                                        count: 0

                                    };

                                }

                            }
                        );


                    /* =============================================
                       CONTEOS DE MARCAS
                       
                       Todas las marcas se consultan
                       EN PARALELO.
                    ============================================= */

                    const brandPromises =
                        brands.map(
                            async (brand) => {

                                try {

                                    const response =
                                        await getProducts({

                                            query: "",

                                            category: null,

                                            brand:
                                                brand.id,

                                            minPrice: null,

                                            maxPrice: null,

                                            available: false,

                                            page: 0,

                                            size: 1,

                                            sort: "name",

                                            direction: "asc"

                                        });


                                    return {

                                        id:
                                            brand.id,

                                        count:
                                            response?.totalElements || 0

                                    };

                                } catch (brandError) {

                                    console.error(
                                        `Error contando marca ${brand.name}:`,
                                        brandError
                                    );

                                    return {

                                        id:
                                            brand.id,

                                        count: 0

                                    };

                                }

                            }
                        );


                    /* =============================================
                       ESPERAR TODAS LAS CONSULTAS
                       
                       Las categorías y marcas ya se están
                       ejecutando simultáneamente.
                    ============================================= */

                    const [
                        totalResponse,
                        categoryResults,
                        brandResults
                    ] = await Promise.all([

                        totalPromise,

                        Promise.all(
                            categoryPromises
                        ),

                        Promise.all(
                            brandPromises
                        )

                    ]);


                    /* =============================================
                       TOTAL PRODUCTOS
                    ============================================= */

                    const total =
                        totalResponse?.totalElements || 0;


                    setFilterTotalElements(
                        total
                    );


                    console.log(
                        "TOTAL PRODUCTOS:",
                        total
                    );


                    /* =============================================
                       CREAR MAPA DE CATEGORÍAS
                    ============================================= */

                    const newCategoryCounts = {};


                    categoryResults.forEach(
                        ({ id, count }) => {

                            newCategoryCounts[id] =
                                count;

                        }
                    );


                    /* =============================================
                       CREAR MAPA DE MARCAS
                    ============================================= */

                    const newBrandCounts = {};


                    brandResults.forEach(
                        ({ id, count }) => {

                            newBrandCounts[id] =
                                count;

                        }
                    );


                    /* =============================================
                       ACTUALIZAR ESTADOS
                    ============================================= */

                    setCategoryCounts(
                        newCategoryCounts
                    );

                    setBrandCounts(
                        newBrandCounts
                    );


                    /* =============================================
                       DEBUG
                    ============================================= */

                    console.log(
                        "CONTEOS CATEGORÍAS:",
                        newCategoryCounts
                    );

                    console.log(
                        "CONTEOS MARCAS:",
                        newBrandCounts
                    );

                    console.log(
                        "================================="
                    );


                } catch (err) {

                    console.error(
                        "Error obteniendo conteos:",
                        err
                    );

                }

            };


        loadFilterCounts();

    }, [
        loading,
        categories,
        brands
    ]);


    /* =====================================================
       BUSCAR
    ===================================================== */

    const handleSearch =
        (event) => {

            event.preventDefault();

            const value =
                searchInput.trim();

            setCurrentPage(0);


            if (!value) {

                setSearchParams({});

                return;

            }


            setSearchParams({
                query: value
            });

        };


    /* =====================================================
       LIMPIAR BÚSQUEDA
    ===================================================== */

    const handleClearSearch =
        () => {

            setSearchInput("");

            setCurrentPage(0);

            setSearchParams({});

        };


    /* =====================================================
       FILTRO CATEGORÍA
    ===================================================== */

    const handleCategoryChange =
        (categoryId) => {

            setSelectedCategory(
                categoryId
            );

            setCurrentPage(0);

        };


    /* =====================================================
       FILTRO MARCA
    ===================================================== */

    const handleBrandChange =
        (brandId) => {

            setSelectedBrand(
                brandId
            );

            setCurrentPage(0);

        };


    /* =====================================================
       FILTRO PRECIO MÍNIMO
    ===================================================== */

    const handleMinPriceChange =
        (value) => {

            setMinPrice(value);

            setCurrentPage(0);

        };


    /* =====================================================
       FILTRO PRECIO MÁXIMO
    ===================================================== */

    const handleMaxPriceChange =
        (value) => {

            setMaxPrice(value);

            setCurrentPage(0);

        };


    /* =====================================================
       FILTRO DISPONIBILIDAD
    ===================================================== */

    const handleAvailableChange =
        (value) => {

            setAvailable(value);

            setCurrentPage(0);

        };


    /* =====================================================
       ORDENAMIENTO
    ===================================================== */

    const handleSortChange =
        (value) => {

            if (
                value === "name-asc"
            ) {

                setSort("name");

                setDirection("asc");

            }


            if (
                value === "name-desc"
            ) {

                setSort("name");

                setDirection("desc");

            }


            if (
                value === "newest"
            ) {

                setSort("createdAt");

                setDirection("desc");

            }


            setCurrentPage(0);

        };


    /* =====================================================
       LIMPIAR FILTROS
    ===================================================== */

    const handleClearFilters =
        () => {

            setSelectedCategory(null);

            setSelectedBrand(null);

            setMinPrice(null);

            setMaxPrice(null);

            setAvailable(false);

            setSort("name");

            setDirection("asc");

            setCurrentPage(0);

        };


    /* =====================================================
       CAMBIAR PÁGINA
    ===================================================== */

    const handlePageChange =
        (page) => {

            if (
                page < 0 ||
                page >= totalPages
            ) {

                return;

            }


            setCurrentPage(page);


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        };


    /* =====================================================
       REGRESAR
    ===================================================== */

    const handleBack =
        () => {

            navigate(-1);

        };


    /* =====================================================
       COMPARAR PRODUCTO
    ===================================================== */

    const handleCompare =
        (slug) => {

            navigate(
                `/comparacion/${slug}`
            );

        };


    /* =====================================================
       REINTENTAR
    ===================================================== */

    const handleRetry =
        () => {

            window.location.reload();

        };


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <>

                <Header />

                <main className="products-page">

                    <div className="products-container">

                        <ProductsHeader
                            query=""
                            totalElements={0}
                            onBack={handleBack}
                        />

                        <ProductsSkeleton
                            count={3}
                        />

                    </div>

                </main>

            </>

        );

    }


    /* =====================================================
       ERROR
    ===================================================== */

    if (error) {

        return (

            <>

                <Header />

                <main className="products-page">

                    <div className="products-container">

                        <ProductsHeader
                            query=""
                            totalElements={0}
                            onBack={handleBack}
                        />

                        <ProductsError
                            message={error}
                            onRetry={handleRetry}
                        />

                    </div>

                </main>

            </>

        );

    }


    /* =====================================================
       PÁGINA
    ===================================================== */

    return (

        <>

            <Header />


            <main className="products-page">

                <div className="products-container">


                    {/* =========================================
                        HEADER
                    ========================================= */}

                    <ProductsHeader
                        query={query}
                        totalElements={totalElements}
                        onBack={handleBack}
                    />


                    {/* =========================================
                        BUSCADOR
                    ========================================= */}

                    <div className="products-search-wrapper">

                        <ProductsSearch
                            searchInput={searchInput}
                            setSearchInput={setSearchInput}
                            onSearch={handleSearch}
                            onClear={handleClearSearch}
                        />

                    </div>


                    {/* =========================================
                        FILTROS + RESULTADOS
                    ========================================= */}

                    <ProductsLayout

                        filters={

                            <ProductFilters

                                categories={
                                    categories
                                }

                                brands={
                                    brands
                                }


                                /* =====================================
                                   SELECCIONES
                                ===================================== */

                                selectedCategory={
                                    selectedCategory
                                }

                                onCategoryChange={
                                    handleCategoryChange
                                }


                                selectedBrand={
                                    selectedBrand
                                }

                                onBrandChange={
                                    handleBrandChange
                                }


                                /* =====================================
                                   PRECIOS
                                ===================================== */

                                minPrice={
                                    minPrice
                                }

                                maxPrice={
                                    maxPrice
                                }

                                onMinPriceChange={
                                    handleMinPriceChange
                                }

                                onMaxPriceChange={
                                    handleMaxPriceChange
                                }


                                /* =====================================
                                   DISPONIBILIDAD
                                ===================================== */

                                available={
                                    available
                                }

                                onAvailableChange={
                                    handleAvailableChange
                                }


                                /* =====================================
                                   LIMPIAR
                                ===================================== */

                                onClearFilters={
                                    handleClearFilters
                                }


                                /* =====================================
                                   CONTEOS
                                ===================================== */

                                totalElements={
                                    filterTotalElements
                                }

                                categoryCounts={
                                    categoryCounts
                                }

                                brandCounts={
                                    brandCounts
                                }

                            />

                        }

                    >

                        {/* =====================================
                            RESULTADOS TOOLBAR
                        ===================================== */}

                        <div className="products-results-toolbar">

                            <div className="products-results-count">

                                <strong>
                                    {totalElements}
                                </strong>

                                <span>
                                    {
                                        totalElements === 1
                                            ? "producto disponible"
                                            : "productos disponibles"
                                    }
                                </span>

                            </div>


                            <ProductsToolbar

                                sort={
                                    sort
                                }

                                direction={
                                    direction
                                }

                                onSortChange={
                                    handleSortChange
                                }

                            />

                        </div>


                        {/* =====================================
                            RESULTADOS
                        ===================================== */}

                        {

                            products.length === 0

                                ? (

                                    <ProductEmpty

                                        searchQuery={
                                            query
                                        }

                                        onClearFilters={
                                            handleClearFilters
                                        }

                                    />

                                )

                                : (

                                    <>

                                        {/* =================================
                                            GRID
                                        ================================= */}

                                        <ProductsGrid

                                            products={
                                                products
                                            }

                                            onCompare={
                                                handleCompare
                                            }

                                        />


                                        {/* =================================
                                            PAGINACIÓN
                                        ================================= */}

                                        <ProductsPagination

                                            currentPage={
                                                currentPage
                                            }

                                            totalPages={
                                                totalPages
                                            }

                                            onPageChange={
                                                handlePageChange
                                            }

                                        />

                                    </>

                                )

                        }


                    </ProductsLayout>


                </div>

            </main>


            <Footer />

        </>

    );

}


export default Products;