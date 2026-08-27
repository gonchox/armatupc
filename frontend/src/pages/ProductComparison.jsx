import { useEffect, useState } from "react";

import {
    getProductComparison
} from "../services/productService";

import {
    useParams
} from "react-router-dom";

import PriceHistory from "./PriceHistory";

import Header from "../components/Header";

import "../styles/ProductComparison.css";


// =========================================================
// PRODUCT COMPARISON
// =========================================================

function ProductComparison() {

    const [
        product,
        setProduct
    ] = useState(null);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        error,
        setError
    ] = useState(null);


    const [
        sortOrder,
        setSortOrder
    ] = useState("default");


    const {
        slug
    } = useParams();


    // =====================================================
    // OBTENER PRODUCTO
    // =====================================================

    useEffect(() => {

        const loadProduct =
            async () => {

                try {

                    setLoading(true);

                    const data =
                        await getProductComparison(
                            slug
                        );

                    setProduct(
                        data
                    );


                } catch (error) {

                    console.error(
                        "Error obteniendo producto:",
                        error
                    );

                    setError(
                        true
                    );


                } finally {

                    setLoading(
                        false
                    );

                }

            };


        loadProduct();

    }, [
        slug
    ]);


    // =====================================================
    // ORDENAR TIENDAS
    // =====================================================

    const sortedListings =
        product?.listings

            ? [
                ...product.listings
            ].sort(
                (
                    a,
                    b
                ) => {

                    if (
                        sortOrder ===
                        "asc"
                    ) {

                        return (
                            Number(a.price) -
                            Number(b.price)
                        );

                    }


                    if (
                        sortOrder ===
                        "desc"
                    ) {

                        return (
                            Number(b.price) -
                            Number(a.price)
                        );

                    }


                    return 0;

                }
            )

            : [];


    // =====================================================
    // LOADING
    // =====================================================

    if (
        loading
    ) {

        return (

            <div className="page-center">

                <div className="loader"></div>

                <p>
                    Cargando producto...
                </p>

            </div>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (
        error
    ) {

        return (

            <div className="page-center">

                <h2>
                    {error}
                </h2>

            </div>

        );

    }


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="app">


            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            {/* =================================================
                MAIN
            ================================================= */}

            <main className="container">


                {/* =================================================
                    BREADCRUMB
                ================================================= */}

                <div className="breadcrumb">

                    Inicio / Comparación /{" "}

                    {
                        product.name
                    }

                </div>


                {/* =================================================
                    PRODUCT HEADER
                ================================================= */}

                <section className="product-header">


                    {/* =================================================
                        IMAGEN
                    ================================================= */}

                    <div className="product-image-container">

                        {
                            product.imageUrl

                                ? (

                                    <img

                                        src={
                                            product.imageUrl
                                        }

                                        alt={
                                            product.name
                                        }

                                        className="product-image"

                                    />

                                )

                                : (

                                    <div className="image-placeholder">

                                        Sin imagen

                                    </div>

                                )
                        }

                    </div>


                    {/* =================================================
                        INFORMACIÓN DEL PRODUCTO
                    ================================================= */}

                    <div className="product-info">


                        <span className="product-label">

                            COMPARACIÓN DE PRECIOS

                        </span>


                        <h1>

                            {
                                product.name
                            }

                        </h1>

                        {
                            product.brandName && (

                                <span className="product-brand">

                                    {product.brandName}

                                </span>

                            )
                        }



                        <p className="product-description">

                            Compara precios y disponibilidad entre las
                            principales tiendas de tecnología.

                        </p>


                        {/* =================================================
                            MEJOR PRECIO
                        ================================================= */}

                        <div className="best-price">

                            <div>

                                <span>
                                    Mejor precio
                                </span>


                                <strong>

                                    {
                                        product.bestPrice != null

                                            ? `S/ ${Number(
                                                product.bestPrice
                                            ).toFixed(2)}`

                                            : "Precio no disponible"
                                    }

                                </strong>

                            </div>


                            {
                                product.bestPrice != null && (

                                    <div className="best-price-badge">

                                        🏷️ Mejor oferta

                                    </div>

                                )
                            }

                        </div>


                    </div>

                </section>


                {/* =================================================
                    COMPARACIÓN DE TIENDAS
                ================================================= */}

                <section className="comparison-section">


                    {/* =================================================
                        HEADER DE COMPARACIÓN
                    ================================================= */}

                    <div className="section-header">


                        <div>

                            <h2>

                                Comparar precios

                            </h2>


                            <p>

                                Encontramos{" "}

                                {
                                    product.listings.length
                                }

                                {" "}tiendas
                                para este producto.

                            </p>

                        </div>


                        {/* =================================================
                            ORDEN
                        ================================================= */}

                        <select

                            value={
                                sortOrder
                            }

                            onChange={
                                (event) =>
                                    setSortOrder(
                                        event.target.value
                                    )
                            }

                        >

                            <option value="default">

                                Ordenar por precio

                            </option>


                            <option value="asc">

                                Menor precio

                            </option>


                            <option value="desc">

                                Mayor precio

                            </option>

                        </select>

                    </div>


                    {/* =================================================
                        LISTA DE TIENDAS
                    ================================================= */}

                    <div className="store-list">


                        {
                            sortedListings.map(
                                (
                                    listing
                                ) => (

                                    <article

                                        className={
                                            `store-card ${listing.bestPrice &&
                                                listing.active !== false
                                                ? "best-store"
                                                : ""
                                            }`
                                        }

                                        key={
                                            listing.listingId
                                        }

                                    >


                                        {/* =================================================
                                            MEJOR PRECIO
                                        ================================================= */}

                                        {
                                            listing.bestPrice &&
                                            listing.active !== false && (

                                                <div className="best-store-label">

                                                    MEJOR PRECIO

                                                </div>

                                            )
                                        }


                                        {/* =================================================
                                            INFORMACIÓN TIENDA
                                        ================================================= */}

                                        <div className="store-main">


                                            {/* LOGO */}

                                            <div className="store-logo">

                                                {
                                                    listing.storeLogo

                                                        ? (

                                                            <img

                                                                src={
                                                                    listing.storeLogo
                                                                }

                                                                alt={
                                                                    listing.storeName
                                                                }

                                                            />

                                                        )

                                                        : (

                                                            <span>

                                                                {
                                                                    listing.storeName
                                                                        .charAt(0)
                                                                        .toUpperCase()
                                                                }

                                                            </span>

                                                        )
                                                }

                                            </div>


                                            {/* INFORMACIÓN */}

                                            <div className="store-info">


                                                <h3>

                                                    {
                                                        listing.storeName
                                                    }

                                                </h3>


                                                {/* =================================================
                                                    DISPONIBILIDAD
                                                ================================================= */}

                                                <div className="availability">


                                                    {
                                                        listing.active === false

                                                            ? (

                                                                <span className="unavailable">

                                                                    ⚠ Producto no disponible

                                                                </span>

                                                            )

                                                            : listing.available === true

                                                                ? (

                                                                    <span className="available">

                                                                        ● Disponible

                                                                    </span>

                                                                )

                                                                : listing.available === false

                                                                    ? (

                                                                        <span className="unavailable">

                                                                            ● No disponible

                                                                        </span>

                                                                    )

                                                                    : (

                                                                        <span className="unavailable">

                                                                            ● Consultar con la tienda

                                                                        </span>

                                                                    )
                                                    }


                                                    {/* =================================================
                                                        STOCK
                                                    ================================================= */}

                                                    {
                                                        listing.active !== false &&
                                                        listing.stock !== null &&
                                                        listing.stock !== undefined && (

                                                            <span>

                                                                Stock:{" "}

                                                                {
                                                                    listing.stock
                                                                }

                                                            </span>

                                                        )
                                                    }

                                                </div>

                                            </div>

                                        </div>


                                        {/* =================================================
                                            PRECIO
                                        ================================================= */}

                                        <div className="store-price">


                                            <span>

                                                Precio

                                            </span>


                                            <strong>

                                                {
                                                    listing.currency ===
                                                        "PEN"

                                                        ? "S/"

                                                        : listing.currency
                                                }

                                                {" "}

                                                {
                                                    listing.price != null

                                                        ? Number(
                                                            listing.price
                                                        ).toFixed(2)

                                                        : "No disponible"
                                                }

                                            </strong>


                                            {/* =================================================
                                                DIFERENCIA DE PRECIO
                                            ================================================= */}

                                            {
                                                listing.active !== false &&
                                                listing.available &&
                                                !listing.bestPrice &&
                                                product.bestPrice != null && (

                                                    <small className="price-difference">

                                                        +S/{" "}

                                                        {
                                                            (
                                                                Number(
                                                                    listing.price
                                                                ) -
                                                                Number(
                                                                    product.bestPrice
                                                                )
                                                            ).toFixed(2)
                                                        }

                                                    </small>

                                                )
                                            }


                                            {/* =================================================
                                                MEJOR PRECIO
                                            ================================================= */}

                                            {
                                                listing.bestPrice &&
                                                listing.active !== false && (

                                                    <small className="best-price-text">

                                                        Mejor precio

                                                    </small>

                                                )
                                            }

                                        </div>


                                        {/* =================================================
                                            VER TIENDA
                                        ================================================= */}

                                        {
                                            listing.active !== false && (

                                                <a

                                                    href={
                                                        listing.productUrl
                                                    }

                                                    target="_blank"

                                                    rel="noopener noreferrer"

                                                    className="store-button"

                                                >

                                                    Ver tienda →

                                                </a>

                                            )
                                        }


                                    </article>

                                )
                            )
                        }

                    </div>

                </section>


                {/* =================================================
                    HISTORIAL DE PRECIOS
                ================================================= */}

                <PriceHistory
                    slug={
                        slug
                    }
                />


            </main>


            {/* =================================================
                FOOTER
            ================================================= */}

            <footer className="footer">

                <p>

                    © 2026 ArmaTuPC —
                    Compara precios de componentes de PC

                </p>

            </footer>


        </div>

    );

}


export default ProductComparison;