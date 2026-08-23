import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import {
    searchProducts,
    getFeaturedProducts
} from "../services/productService";

import "../styles/Products.css";

function Products() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const query = searchParams.get("query") || "";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const loadProducts = async () => {

            try {

                setLoading(true);
                setError("");

                let response;

                // ==========================================
                // SI HAY QUERY → BUSCAR
                // ==========================================

                if (query.trim()) {

                    response = await searchProducts(query);

                    console.log(
                        "Resultados de búsqueda:",
                        response
                    );

                }

                // ==========================================
                // SI NO HAY QUERY → PRODUCTOS DESTACADOS
                // ==========================================

                else {

                    response = await getFeaturedProducts();

                    console.log(
                        "Productos destacados:",
                        response
                    );

                }

                setProducts(response || []);

            } catch (err) {

                console.error(
                    "Error obteniendo productos:",
                    err
                );

                setError(
                    "No se pudieron obtener los productos."
                );

                setProducts([]);

            } finally {

                setLoading(false);

            }

        };

        loadProducts();

    }, [query]);


    // ==========================================
    // COMPARAR PRODUCTO
    // ==========================================

    const handleCompare = (slug) => {

        navigate(`/comparacion/${slug}`);

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <main className="products-page">

                <div className="products-container">

                    <div className="products-header">

                        <span className="section-label">
                            PRODUCTOS
                        </span>

                        <h1>
                            Cargando productos...
                        </h1>

                    </div>


                    <div className="products-grid">

                        {[1, 2, 3].map((item) => (

                            <div
                                className="product-card skeleton-card"
                                key={item}
                            >

                                <div className="skeleton skeleton-image"></div>

                                <div className="skeleton skeleton-title"></div>

                                <div className="skeleton skeleton-line"></div>

                                <div className="skeleton skeleton-button"></div>

                            </div>

                        ))}

                    </div>

                </div>

            </main>

        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (

            <main className="products-page">

                <div className="products-container">

                    <div className="products-error">

                        <div className="error-icon">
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

        );

    }


    // ==========================================
    // PÁGINA
    // ==========================================

    return (

        <main className="products-page">

            <div className="products-container">


                {/* =====================================
                    HEADER
                ====================================== */}

                <div className="products-header">

                    <span className="section-label">

                        {query
                            ? "RESULTADOS DE BÚSQUEDA"
                            : "PRODUCTOS"
                        }

                    </span>


                    <h1>

                        {query ? (

                            <>
                                Resultados para{" "}

                                <span className="search-query">
                                    "{query}"
                                </span>
                            </>

                        ) : (

                            "Productos destacados"

                        )}

                    </h1>


                    <p className="results-count">

                        {products.length}{" "}

                        {products.length === 1
                            ? "producto encontrado"
                            : "productos encontrados"
                        }

                    </p>

                </div>


                {/* =====================================
                    SIN RESULTADOS
                ====================================== */}

                {products.length === 0 ? (

                    <div className="empty-results">

                        <div className="empty-icon">
                            🔎
                        </div>


                        <h2>
                            No encontramos productos
                        </h2>


                        <p>

                            No encontramos resultados para{" "}

                            <strong>
                                "{query}"
                            </strong>.

                        </p>


                        <p>
                            Intenta buscar por nombre,
                            marca, categoría o SKU.
                        </p>

                    </div>

                ) : (


                    /* =================================
                       GRID
                    ================================= */

                    <div className="products-grid">

                        {products.map((product) => (

                            <article
                                className="product-card"
                                key={product.id}
                            >


                                {/* IMAGEN */}

                                <div className="product-image-container">

                                    {product.imageUrl ? (

                                        <img
                                            src={product.imageUrl}
                                            alt={product.name}
                                            className="product-image"

                                            onError={(event) => {

                                                event.currentTarget.style.display =
                                                    "none";

                                                event.currentTarget.parentElement.classList.add(
                                                    "image-error"
                                                );

                                            }}

                                        />

                                    ) : (

                                        <div className="image-placeholder">

                                            <span>
                                                Sin imagen
                                            </span>

                                        </div>

                                    )}

                                </div>


                                {/* CONTENIDO */}

                                <div className="product-content">


                                    <div className="product-category">

                                        {product.categoryName ||
                                            "Componente"}

                                    </div>


                                    <h2 className="product-name">

                                        {product.name}

                                    </h2>


                                    {product.brandName && (

                                        <p className="product-brand">

                                            {product.brandName}

                                        </p>

                                    )}


                                    {product.sku && (

                                        <p className="product-sku">

                                            SKU: {product.sku}

                                        </p>

                                    )}


                                    {/* BOTÓN */}

                                    <button
                                        className="compare-button"
                                        onClick={() =>
                                            handleCompare(
                                                product.slug
                                            )
                                        }
                                    >

                                        Comparar precios

                                        <span className="arrow">
                                            →
                                        </span>

                                    </button>

                                </div>

                            </article>

                        ))}

                    </div>

                )}

            </div>

        </main>

    );

}

export default Products;