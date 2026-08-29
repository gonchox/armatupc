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
    searchProducts,
    getFeaturedProducts
} from "../services/productService";

import "../styles/Products.css";



function Products() {

    const [
        searchParams,
        setSearchParams
    ] = useSearchParams();


    const navigate =
        useNavigate();


    const query =
        searchParams.get("query") || "";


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

        const loadProducts =
            async () => {

                try {

                    setLoading(true);

                    setError("");


                    let response;


                    // =========================================
                    // BÚSQUEDA
                    // =========================================

                    if (
                        query.trim()
                    ) {

                        response =
                            await searchProducts(
                                query.trim()
                            );


                    }

                    // =========================================
                    // PRODUCTOS DESTACADOS
                    // =========================================

                    else {

                        response =
                            await getFeaturedProducts();

                    }


                    setProducts(
                        response || []
                    );


                } catch (err) {

                    console.error(
                        "Error obteniendo productos:",
                        err
                    );


                    setError(
                        "No se pudieron obtener los productos."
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


        loadProducts();

    }, [
        query
    ]);


    // =====================================================
    // BUSCAR
    // =====================================================

    const handleSearch =
        (event) => {

            event.preventDefault();


            const value =
                searchInput.trim();


            if (!value) {

                setSearchParams(
                    {}
                );

                return;

            }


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

            setSearchParams(
                {}
            );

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

                                    "Productos destacados"

                                )
                            }

                        </h1>


                        <p
                            className="results-count"
                        >

                            {
                                query
                                    ? `${products.length} ${products.length === 1
                                        ? "producto encontrado"
                                        : "productos encontrados"
                                    }`
                                    : "Los últimos productos agregados al catálogo"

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


                            /* =================================================
                               GRID
                            ================================================= */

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

                                                    <div
                                                        className="product-category"
                                                    >

                                                        {
                                                            product.categoryName ||
                                                            "Componente"
                                                        }

                                                    </div>


                                                    <h2
                                                        className="product-name"
                                                    >

                                                        {
                                                            product.name
                                                        }

                                                    </h2>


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

                        )
                    }

                </div>

            </main>
        </>
    );

}


export default Products;