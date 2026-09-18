import {
    SparklesIcon,
    ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

import CylinderCarousel from "./CylinderCarousel";

import "../../styles/statistics/LatestProductsSection.css";

function LatestProductsSection({ products }) {

    if (!products || products.length === 0) {
        return null;
    }

    return (
        <section className="latest-products-section">

            {/* HEADER */}

            <div className="latest-products-header">

                <div className="latest-products-title-wrapper">

                    <div className="latest-products-icon">
                        <SparklesIcon />
                    </div>

                    <div>
                        <span className="latest-products-eyebrow">
                            NOVEDADES
                        </span>

                        <h2>
                            Últimos productos
                        </h2>
                    </div>

                </div>

                <p className="latest-products-description">
                    Descubre los productos incorporados
                    recientemente a nuestro catálogo.
                </p>

            </div>


            {/* CYLINDER */}

            <CylinderCarousel
                items={products}
                cardWidth={250}
                animationDuration={32}
                renderItem={(product) => (

                    <article className="latest-product-card">

                        {/* IMAGEN */}

                        <div className="latest-product-image-wrapper">

                            {product.imageUrl ? (
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="latest-product-image"
                                />
                            ) : (
                                <div className="latest-product-image-placeholder">
                                    Sin imagen
                                </div>
                            )}

                            <span className="latest-product-badge">
                                NUEVO
                            </span>

                        </div>


                        {/* CONTENIDO */}

                        <div className="latest-product-content">

                            <span className="latest-product-brand">
                                {product.brandName ||
                                    "Sin marca"}
                            </span>

                            <h3>
                                {product.name}
                            </h3>

                            <span className="latest-product-category">
                                {product.categoryName ||
                                    "Producto"}
                            </span>


                            {/* FOOTER */}

                            <div className="latest-product-footer">

                                <span>
                                    Recién añadido
                                </span>

                                {product.id && (
                                    <a
                                        href={`/productos/${product.id}`}
                                        className="latest-product-link"
                                        onClick={(event) =>
                                            event.stopPropagation()
                                        }
                                    >
                                        <ArrowTopRightOnSquareIcon />
                                    </a>
                                )}

                            </div>

                        </div>

                    </article>

                )}
            />

        </section>
    );
}

export default LatestProductsSection;