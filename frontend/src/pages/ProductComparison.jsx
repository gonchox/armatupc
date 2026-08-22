import { useEffect, useState } from "react";
import { getProductComparison } from "../services/productService";
import { useParams } from "react-router-dom";
import PriceHistory from "./PriceHistory";
import "../styles/ProductComparison.css";

function ProductComparison() {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortOrder, setSortOrder] = useState("default");
    const { slug } = useParams();

    useEffect(() => {
        const loadProduct = async () => {
            try {
                setLoading(true);

                const data = await getProductComparison(slug);

                setProduct(data);
            } catch (error) {
                console.error("Error obteniendo producto:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        loadProduct();
    }, [slug]);

    const sortedListings = product?.listings
        ? [...product.listings].sort((a, b) => {
            if (sortOrder === "asc") {
                return Number(a.price) - Number(b.price);
            }

            if (sortOrder === "desc") {
                return Number(b.price) - Number(a.price);
            }

            return 0;
        })
        : [];

    if (loading) {
        return (
            <div className="page-center">
                <div className="loader"></div>
                <p>Cargando producto...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-center">
                <h2>{error}</h2>
            </div>
        );
    }

    return (
        <div className="app">

            {/* HEADER */}

            <header className="header">
                <div className="header-content">

                    <div className="logo">
                        <span>Arma</span>TuPC
                    </div>

                    <div className="search">
                        <input
                            type="text"
                            placeholder="¿Qué componente estás buscando?"
                        />

                        <button>
                            🔍
                        </button>
                    </div>

                    <nav>
                        <a href="#">Inicio</a>
                        <a href="#">Productos</a>
                        <a href="#">Tiendas</a>
                    </nav>

                </div>
            </header>

            {/* MAIN */}

            <main className="container">

                <div className="breadcrumb">
                    Inicio / Comparación / {product.name}
                </div>

                {/* PRODUCT */}

                <section className="product-header">

                    <div className="product-image-container">

                        {product.imageUrl ? (
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                className="product-image"
                            />
                        ) : (
                            <div className="image-placeholder">
                                Sin imagen
                            </div>
                        )}

                    </div>

                    <div className="product-info">

                        <span className="product-label">
                            COMPARACIÓN DE PRECIOS
                        </span>

                        <h1>
                            {product.name}
                        </h1>

                        <p className="product-description">
                            Compara precios y disponibilidad entre las
                            principales tiendas de tecnología.
                        </p>

                        <div className="best-price">

                            <div>
                                <span>
                                    Mejor precio
                                </span>

                                <strong>
                                    S/ {Number(product.bestPrice).toFixed(2)}
                                </strong>
                            </div>

                            <div className="best-price-badge">
                                🏷️ Mejor oferta
                            </div>

                        </div>

                    </div>

                </section>

                {/* STORES */}

                <section className="comparison-section">

                    <div className="section-header">

                        <div>
                            <h2>
                                Comparar precios
                            </h2>

                            <p>
                                Encontramos {product.listings.length} tiendas
                                para este producto.
                            </p>
                        </div>

                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                        >
                            <option value="default">Ordenar por precio</option>
                            <option value="asc">Menor precio</option>
                            <option value="desc">Mayor precio</option>
                        </select>

                    </div>

                    <div className="store-list">

                        {sortedListings.map((listing) => (

                            <article
                                className={`store-card ${listing.bestPrice
                                    ? "best-store"
                                    : ""
                                    }`}
                                key={listing.listingId}
                            >

                                {listing.bestPrice && (
                                    <div className="best-store-label">
                                        MEJOR PRECIO
                                    </div>
                                )}

                                <div className="store-main">

                                    <div className="store-logo">

                                        {listing.storeLogo ? (
                                            <img
                                                src={listing.storeLogo}
                                                alt={listing.storeName}
                                            />
                                        ) : (
                                            <span>
                                                {listing.storeName
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                        )}

                                    </div>

                                    <div className="store-info">

                                        <h3>
                                            {listing.storeName}
                                        </h3>

                                        <div className="availability">

                                            <span
                                                className={
                                                    listing.available
                                                        ? "available"
                                                        : "unavailable"
                                                }
                                            >
                                                {listing.available
                                                    ? "● Disponible"
                                                    : "● No disponible"}
                                            </span>

                                            {listing.stock !== null && (
                                                <span>
                                                    Stock: {listing.stock}
                                                </span>
                                            )}

                                        </div>

                                    </div>

                                </div>

                                <div className="store-price">

                                    <span>Precio</span>

                                    <strong>
                                        {listing.currency === "PEN"
                                            ? "S/"
                                            : listing.currency}{" "}
                                        {Number(listing.price).toFixed(2)}
                                    </strong>

                                    {listing.available &&
                                        !listing.bestPrice &&
                                        product.bestPrice != null && (
                                            <small className="price-difference">
                                                +S/{" "}
                                                {(
                                                    Number(listing.price) -
                                                    Number(product.bestPrice)
                                                ).toFixed(2)}
                                            </small>
                                        )}

                                    {listing.bestPrice && (
                                        <small className="best-price-text">
                                            Mejor precio
                                        </small>
                                    )}

                                </div>

                                <a
                                    href={listing.productUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="store-button"
                                >
                                    Ver tienda →
                                </a>

                            </article>

                        ))}

                    </div>

                </section>

                {/* PRICE HISTORY */}

                <PriceHistory slug={slug} />

            </main>

            {/* FOOTER */}

            <footer className="footer">
                <p>
                    © 2026 ArmaTuPC — Compara precios de componentes de PC
                </p>
            </footer>

        </div>
    );
}

export default ProductComparison;