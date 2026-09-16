import {
    useEffect,
    useState
} from "react";

import Header
    from "../components/Header";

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

import "../styles/Products.css";

import Footer
    from "../components/Footer";


// =========================================================
// PRODUCTS
// =========================================================

function Products() {

    // =====================================================
    // URL / NAVEGACIÓN
    // =====================================================

    const [
        searchParams,
        setSearchParams
    ] = useSearchParams();

    const navigate =
        useNavigate();

    const query =
        searchParams.get("query") || "";


    // =====================================================
    // ESTADOS
    // =====================================================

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


    // =====================================================
    // FILTROS
    // =====================================================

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

    const [
        sort,
        setSort
    ] = useState("name");

    const [
        direction,
        setDirection
    ] = useState("asc");


    // =====================================================
    // SINCRONIZAR INPUT CON URL
    // =====================================================

    useEffect(() => {

        setSearchInput(query);

    }, [
        query
    ]);


    // =====================================================
    // CARGAR CATEGORÍAS
    // =====================================================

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


    // =====================================================
    // CARGAR MARCAS
    // =====================================================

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


    // =====================================================
    // CARGAR PRODUCTOS + MEJORES PRECIOS
    // =====================================================

    useEffect(() => {

        const loadProducts =
            async () => {

                try {

                    setLoading(true);

                    setError("");


                    // =================================================
                    // OBTENER PRODUCTOS DE LA PÁGINA ACTUAL
                    // =================================================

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


                    // =================================================
                    // INFORMACIÓN DE PAGINACIÓN
                    // =================================================

                    setTotalPages(
                        response?.totalPages || 0
                    );

                    setTotalElements(
                        response?.totalElements || 0
                    );


                    // =================================================
                    // SI NO HAY PRODUCTOS
                    // =================================================

                    if (
                        pageProducts.length === 0
                    ) {

                        setProducts([]);

                        return;

                    }


                    // =================================================
                    // OBTENER IDS DE LOS PRODUCTOS
                    // =================================================

                    const productIds =
                        pageProducts.map(
                            product =>
                                product.id
                        );


                    // =================================================
                    // OBTENER MEJORES PRECIOS EN BATCH
                    // =================================================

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


                    // =================================================
                    // CREAR MAPA PRODUCT ID → BEST PRICE
                    // =================================================

                    const bestPriceMap =
                        new Map(
                            bestPrices.map(
                                listing => [
                                    listing.productId,
                                    listing
                                ]
                            )
                        );

                    console.log(
                        "BEST PRICE MAP:",
                        [...bestPriceMap.entries()]
                    );


                    // =================================================
                    // COMBINAR PRODUCTOS + PRECIOS
                    // =================================================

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


    // =====================================================
    // BUSCAR
    // =====================================================

    const handleSearch =
        (event) => {

            event.preventDefault();


            const value =
                searchInput.trim();


            // Volver a página 1

            setCurrentPage(0);


            // Búsqueda vacía

            if (!value) {

                setSearchParams({});

                return;

            }


            // Actualizar URL

            setSearchParams({
                query: value
            });

        };


    // =====================================================
    // LIMPIAR BÚSQUEDA
    // =====================================================

    const handleClearSearch =
        () => {

            setSearchInput("");

            setCurrentPage(0);

            setSearchParams({});

        };


    // =====================================================
    // FILTRO CATEGORÍA
    // =====================================================

    const handleCategoryChange =
        (categoryId) => {

            setSelectedCategory(
                categoryId
            );

            setCurrentPage(0);

        };


    // =====================================================
    // FILTRO MARCA
    // =====================================================

    const handleBrandChange =
        (brandId) => {

            setSelectedBrand(
                brandId
            );

            setCurrentPage(0);

        };


    // =====================================================
    // FILTRO PRECIO MÍNIMO
    // =====================================================

    const handleMinPriceChange =
        (value) => {

            setMinPrice(value);

            setCurrentPage(0);

        };


    // =====================================================
    // FILTRO PRECIO MÁXIMO
    // =====================================================

    const handleMaxPriceChange =
        (value) => {

            setMaxPrice(value);

            setCurrentPage(0);

        };


    // =====================================================
    // FILTRO DISPONIBILIDAD
    // =====================================================

    const handleAvailableChange =
        (value) => {

            setAvailable(value);

            setCurrentPage(0);

        };


    // =====================================================
    // ORDENAMIENTO
    // =====================================================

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


    // =====================================================
    // LIMPIAR FILTROS
    // =====================================================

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


    // =====================================================
    // CAMBIAR PÁGINA
    // =====================================================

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


    // =====================================================
    // REGRESAR
    // =====================================================

    const handleBack =
        () => {

            navigate(-1);

        };


    // =====================================================
    // COMPARAR PRODUCTO
    // =====================================================

    const handleCompare =
        (slug) => {

            navigate(
                `/comparacion/${slug}`
            );

        };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <>

                <Header />

                <main
                    className="products-page"
                >

                    <div
                        className="products-container"
                    >

                        <div
                            className="products-topbar"
                        >

                            <button
                                type="button"
                                className="back-button"
                                onClick={
                                    handleBack
                                }
                            >

                                ← Regresar

                            </button>

                        </div>


                        <div
                            className="products-header"
                        >

                            <span
                                className="section-label"
                            >

                                PRODUCTOS

                            </span>


                            <h1>
                                Cargando productos...
                            </h1>

                        </div>


                        <div
                            className="products-grid"
                        >

                            {[1, 2, 3].map(
                                (item) => (

                                    <div
                                        className="product-card skeleton-card"
                                        key={item}
                                    >

                                        <div
                                            className="skeleton skeleton-image"
                                        />

                                        <div
                                            className="skeleton skeleton-title"
                                        />

                                        <div
                                            className="skeleton skeleton-line"
                                        />

                                        <div
                                            className="skeleton skeleton-button"
                                        />

                                    </div>

                                )
                            )}

                        </div>

                    </div>

                </main>

            </>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error) {

        return (

            <>

                <Header />

                <main
                    className="products-page"
                >

                    <div
                        className="products-container"
                    >

                        <div
                            className="products-topbar"
                        >

                            <button
                                type="button"
                                className="back-button"
                                onClick={
                                    handleBack
                                }
                            >

                                ← Regresar

                            </button>

                        </div>


                        <div
                            className="products-error"
                        >

                            <div
                                className="error-icon"
                            >
                                !
                            </div>


                            <h2>
                                {error}
                            </h2>


                            <p>
                                Intenta nuevamente
                                en unos segundos.
                            </p>

                        </div>

                    </div>

                </main>

            </>

        );

    }


    // =====================================================
    // PÁGINA
    // =====================================================

    return (

        <>

            <Header />


            <main
                className="products-page"
            >

                <div
                    className="products-container"
                >


                    {/* =================================================
                        BOTÓN REGRESAR
                    ================================================= */}

                    <div
                        className="products-topbar"
                    >

                        <button
                            type="button"
                            className="back-button"
                            onClick={
                                handleBack
                            }
                        >

                            ← Regresar

                        </button>

                    </div>


                    {/* =================================================
                        HEADER
                    ================================================= */}

                    <div
                        className="products-header"
                    >

                        <span
                            className="section-label"
                        >

                            {
                                query
                                    ? "RESULTADOS DE BÚSQUEDA"
                                    : "PRODUCTOS"
                            }

                        </span>


                        <h1>

                            {
                                query ? (

                                    <>

                                        Resultados para{" "}

                                        <span
                                            className="search-query"
                                        >

                                            "{query}"

                                        </span>

                                    </>

                                ) : (

                                    "Todos los productos"

                                )
                            }

                        </h1>


                        <p
                            className="results-count"
                        >

                            {
                                query

                                    ? `${totalElements} ${totalElements === 1
                                        ? "producto encontrado"
                                        : "productos encontrados"
                                    }`

                                    : `${totalElements} ${totalElements === 1
                                        ? "producto"
                                        : "productos"
                                    } disponibles`
                            }

                        </p>

                    </div>


                    {/* =================================================
                        BUSCADOR
                    ================================================= */}

                    <form
                        className="products-search"
                        onSubmit={
                            handleSearch
                        }
                    >

                        <span
                            className="search-icon"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
                        </span>


                        <input
                            type="text"
                            value={
                                searchInput
                            }
                            onChange={
                                event =>
                                    setSearchInput(
                                        event.target.value
                                    )
                            }
                            placeholder="Buscar por producto, marca, categoría o SKU..."
                            aria-label="Buscar productos"
                        />


                        {
                            searchInput && (

                                <button
                                    type="button"
                                    className="clear-search"
                                    onClick={
                                        handleClearSearch
                                    }
                                    aria-label="Limpiar búsqueda"
                                >

                                    ×

                                </button>

                            )
                        }


                        <button
                            type="submit"
                            className="search-button"
                        >

                            Buscar

                        </button>

                    </form>


                    {/* =================================================
                        LAYOUT FILTROS + PRODUCTOS
                    ================================================= */}

                    <div
                        className="products-layout"
                    >


                        {/* =================================================
                            SIDEBAR DE FILTROS
                        ================================================= */}

                        <ProductFilters

                            categories={
                                categories
                            }

                            brands={
                                brands
                            }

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

                            available={
                                available
                            }

                            onAvailableChange={
                                handleAvailableChange
                            }

                            sort={
                                sort
                            }

                            direction={
                                direction
                            }

                            onSortChange={
                                handleSortChange
                            }

                            onClearFilters={
                                handleClearFilters
                            }

                        />


                        {/* =================================================
                            RESULTADOS
                        ================================================= */}

                        <section
                            className="products-results"
                        >

                            {
                                products.length === 0 ? (

                                    <div
                                        className="empty-results"
                                    >

                                        <div
                                            className="empty-icon"
                                        >
                                            🔎
                                        </div>


                                        <h2>
                                            No encontramos productos
                                        </h2>


                                        {
                                            query && (

                                                <p>

                                                    No encontramos
                                                    resultados para{" "}

                                                    <strong>
                                                        "{query}"
                                                    </strong>.

                                                </p>

                                            )
                                        }


                                        <p>
                                            Intenta buscar por nombre,
                                            marca, categoría o SKU.
                                        </p>

                                    </div>

                                ) : (

                                    <>


                                        {/* =================================================
                                            GRID
                                        ================================================= */}

                                        <div
                                            className="products-grid"
                                        >

                                            {
                                                products.map(
                                                    product => (

                                                        <article
                                                            className="product-card"
                                                            key={
                                                                product.id
                                                            }
                                                        >


                                                            {/* =================================================
                                                                IMAGEN
                                                            ================================================= */}

                                                            <div
                                                                className="product-image-container"
                                                            >

                                                                {
                                                                    product.imageUrl ? (

                                                                        <img
                                                                            src={
                                                                                product.imageUrl
                                                                            }
                                                                            alt={
                                                                                product.name
                                                                            }
                                                                            className="product-image"
                                                                            onError={
                                                                                event => {

                                                                                    event.currentTarget.style.display =
                                                                                        "none";

                                                                                    event.currentTarget.parentElement.classList.add(
                                                                                        "image-error"
                                                                                    );

                                                                                }
                                                                            }
                                                                        />

                                                                    ) : (

                                                                        <div
                                                                            className="image-placeholder"
                                                                        >

                                                                            <span>
                                                                                Sin imagen
                                                                            </span>

                                                                        </div>

                                                                    )
                                                                }

                                                            </div>


                                                            {/* =================================================
                                                                CONTENIDO
                                                            ================================================= */}

                                                            <div
                                                                className="product-content"
                                                            >


                                                                {/* =================================================
                                                                    CATEGORÍA
                                                                ================================================= */}

                                                                <div
                                                                    className="product-category"
                                                                >

                                                                    {
                                                                        product.categoryName ||
                                                                        "Componente"
                                                                    }

                                                                </div>


                                                                {/* =================================================
                                                                    NOMBRE
                                                                ================================================= */}

                                                                <h2
                                                                    className="product-name"
                                                                >

                                                                    {
                                                                        product.name
                                                                    }

                                                                </h2>


                                                                {/* =================================================
                                                                    MARCA
                                                                ================================================= */}

                                                                {
                                                                    product.brandName && (

                                                                        <p
                                                                            className="product-brand"
                                                                        >

                                                                            {
                                                                                product.brandName
                                                                            }

                                                                        </p>

                                                                    )
                                                                }


                                                                {/* =================================================
                                                                    SKU
                                                                ================================================= */}

                                                                {
                                                                    product.sku && (

                                                                        <p
                                                                            className="product-sku"
                                                                        >

                                                                            SKU:{" "}

                                                                            {
                                                                                product.sku
                                                                            }

                                                                        </p>

                                                                    )
                                                                }


                                                                {/* =================================================
    PRECIO
================================================= */}

                                                                <div className="product-price">

                                                                    {product.bestPrice ? (

                                                                        <div className="product-price-content">

                                                                            <span className="product-price-label">
                                                                                Desde
                                                                            </span>

                                                                            <span className="product-price-value">

                                                                                S/{" "}

                                                                                {Number(
                                                                                    product.bestPrice.price
                                                                                ).toLocaleString(
                                                                                    "es-PE",
                                                                                    {
                                                                                        minimumFractionDigits: 2,
                                                                                        maximumFractionDigits: 2
                                                                                    }
                                                                                )}

                                                                            </span>

                                                                        </div>

                                                                    ) : (

                                                                        <div className="product-price-content">

                                                                            <span className="product-price-label">
                                                                                Precio
                                                                            </span>

                                                                            <span className="product-price-unavailable">
                                                                                No disponible
                                                                            </span>

                                                                        </div>

                                                                    )}

                                                                </div>


                                                                {/* =================================================
                                                                    COMPARAR PRECIOS
                                                                ================================================= */}

                                                                <button
                                                                    type="button"
                                                                    className="compare-button"
                                                                    onClick={() =>
                                                                        handleCompare(
                                                                            product.slug
                                                                        )
                                                                    }
                                                                >

                                                                    Comparar precios

                                                                    <span
                                                                        className="arrow"
                                                                    >
                                                                        →
                                                                    </span>

                                                                </button>

                                                            </div>

                                                        </article>

                                                    )
                                                )
                                            }

                                        </div>


                                        {/* =================================================
                                            PAGINACIÓN
                                        ================================================= */}

                                        {
                                            totalPages > 1 && (

                                                <div
                                                    className="products-pagination"
                                                >


                                                    {/* =================================================
                                                        ANTERIOR
                                                    ================================================= */}

                                                    <button
                                                        type="button"
                                                        className="pagination-button"
                                                        disabled={
                                                            currentPage === 0
                                                        }
                                                        onClick={() =>
                                                            handlePageChange(
                                                                currentPage - 1
                                                            )
                                                        }
                                                    >

                                                        ←

                                                    </button>


                                                    {/* =================================================
                                                        NÚMEROS
                                                    ================================================= */}

                                                    {
                                                        Array.from(
                                                            {
                                                                length:
                                                                    totalPages
                                                            },
                                                            (_, index) => (

                                                                <button
                                                                    key={
                                                                        index
                                                                    }
                                                                    type="button"
                                                                    className={
                                                                        `pagination-button ${currentPage === index
                                                                            ? "active"
                                                                            : ""
                                                                        }`
                                                                    }
                                                                    onClick={() =>
                                                                        handlePageChange(
                                                                            index
                                                                        )
                                                                    }
                                                                >

                                                                    {
                                                                        index + 1
                                                                    }

                                                                </button>

                                                            )
                                                        )
                                                    }


                                                    {/* =================================================
                                                        SIGUIENTE
                                                    ================================================= */}

                                                    <button
                                                        type="button"
                                                        className="pagination-button"
                                                        disabled={
                                                            currentPage ===
                                                            totalPages - 1
                                                        }
                                                        onClick={() =>
                                                            handlePageChange(
                                                                currentPage + 1
                                                            )
                                                        }
                                                    >

                                                        →

                                                    </button>

                                                </div>

                                            )
                                        }


                                    </>

                                )
                            }

                        </section>

                    </div>

                </div>

            </main>


            <Footer />

        </>

    );

}


export default Products;