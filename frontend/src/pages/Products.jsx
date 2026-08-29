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
    getProducts
} from "../services/productService";

import "../styles/Products.css";
import Footer from "../components/Footer";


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
    // SINCRONIZAR INPUT CON URL
    // =====================================================

    useEffect(() => {

        setSearchInput(
            query
        );

    }, [
        query
    ]);


    // =====================================================
    // CARGAR PRODUCTOS
    // =====================================================

    useEffect(() => {

        const loadProducts = async () => {

            try {

                setLoading(true);

                setError("");


                const response =
                    await getProducts({

                        query:
                            query.trim(),

                        page:
                            currentPage,

                        size:
                            pageSize,

                        sort:
                            "name",

                        direction:
                            "asc"

                    });


                // =====================================================
                // PRODUCTOS DE LA PÁGINA ACTUAL
                // =====================================================

                setProducts(
                    response?.content || []
                );


                // =====================================================
                // INFORMACIÓN DE PAGINACIÓN
                // =====================================================

                setTotalPages(
                    response?.totalPages || 0
                );


                setTotalElements(
                    response?.totalElements || 0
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
        currentPage
    ]);


    // =====================================================
    // BUSCAR
    // =====================================================

    const handleSearch =
        (event) => {

            event.preventDefault();


            const value =
                searchInput.trim();


            // =====================================================
            // SIEMPRE VOLVER A PÁGINA 1
            // =====================================================

            setCurrentPage(0);


            // =====================================================
            // BÚSQUEDA VACÍA
            // =====================================================

            if (!value) {

                setSearchParams({});

                return;

            }


            // =====================================================
            // ACTUALIZAR URL
            // =====================================================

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

            navigate(
                -1
            );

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


                        {/* =================================================
                            TOPBAR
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

                                PRODUCTOS

                            </span>


                            <h1>

                                Cargando productos...

                            </h1>

                        </div>


                        {/* =================================================
                            SKELETON
                        ================================================= */}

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
                                        ></div>


                                        <div
                                            className="skeleton skeleton-title"
                                        ></div>


                                        <div
                                            className="skeleton skeleton-line"
                                        ></div>


                                        <div
                                            className="skeleton skeleton-button"
                                        ></div>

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


                        {/* =================================================
                            TOPBAR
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
                            ERROR
                        ================================================= */}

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

                                Intenta nuevamente en unos segundos.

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


                        {/* =================================================
                            CONTADOR
                        ================================================= */}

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

                            🔍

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
                        SIN RESULTADOS
                    ================================================= */}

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

                                            No encontramos resultados para{" "}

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


                                                        {/* CATEGORÍA */}

                                                        <div
                                                            className="product-category"
                                                        >

                                                            {
                                                                product.categoryName ||
                                                                "Componente"
                                                            }

                                                        </div>


                                                        {/* NOMBRE */}

                                                        <h2
                                                            className="product-name"
                                                        >

                                                            {
                                                                product.name
                                                            }

                                                        </h2>


                                                        {/* MARCA */}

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


                                                        {/* SKU */}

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
                                                            COMPARAR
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


                                            {/* ANTERIOR */}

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


                                            {/* NÚMEROS */}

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


                                            {/* SIGUIENTE */}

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


                </div>

            </main>

            <Footer />

        </>

    );

}


export default Products;