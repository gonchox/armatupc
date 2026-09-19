import React, { forwardRef } from "react";
import "../../styles/statistics/CylinderCarousel.css";

const CylinderCarousel = forwardRef(
    (
        {
            products = [],
            animationDuration = 38,
            cardWidth = 280,
            className = "",
        },
        ref
    ) => {
        const N = products.length;

        if (!N) {
            return null;
        }

        /*
         * =====================================================
         * GEOMETRÍA DEL CYLINDER CAROUSEL
         * =====================================================
         */

        const angle = (2 * Math.PI) / N;

        /*
         * Radio base del CylinderCarousel original.
         */
        const baseRadius =
            (cardWidth / 2 + 18) /
            Math.tan(angle / 2);


        /*
         * =====================================================
         * APERTURA HORIZONTAL
         * =====================================================
         *
         * 1.00 = cilindro original
         * 1.30 = ocupa mucho más ancho
         * 1.50 = demasiado abierto
         *
         * 1.30 es el punto que buscamos:
         *
         *       casi FULL WIDTH
         *
         * manteniendo las tarjetas relativamente juntas.
         */

        const cylinderScale = 1.20;

        const radius =
            baseRadius * cylinderScale;


        /*
         * =====================================================
         * CSS VARIABLES
         * =====================================================
         */

        const customStyle = {
            "--n": N,
            "--w": `${cardWidth}px`,
            "--radius": `${radius}px`,
            "--ba": `calc(1turn / var(--n))`,
            "--anim-dur": `${animationDuration}s`,
        };


        return (
            <div
                ref={ref}
                className={`cylinder-carousel ${className}`}
            >

                <div
                    className="cylinder-carousel-container"
                    style={customStyle}
                >

                    {products.map((product, index) => (

                        <article
                            key={
                                product.id ??
                                index
                            }
                            className="cylinder-carousel-item"
                            style={{
                                "--i": index,
                            }}
                        >

                            <div className="latest-product-card">

                                {/* =================================================
                                    IMAGE
                                ================================================= */}

                                <div className="latest-product-image-wrapper">

                                    <span className="latest-product-badge">
                                        NUEVO
                                    </span>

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

                                </div>


                                {/* =================================================
                                    CONTENT
                                ================================================= */}

                                <div className="latest-product-content">

                                    {product.brandName && (

                                        <span className="latest-product-brand">
                                            {product.brandName}
                                        </span>

                                    )}


                                    <h3>
                                        {product.name}
                                    </h3>


                                    {product.categoryName && (

                                        <span className="latest-product-category">
                                            {product.categoryName}
                                        </span>

                                    )}


                                    {/* =================================================
                                        FOOTER
                                    ================================================= */}

                                    <div className="latest-product-footer">

                                        <span className="latest-product-price">

                                            {product.price != null
                                                ? `€${Number(
                                                    product.price
                                                ).toFixed(2)}`
                                                : "Consultar"
                                            }

                                        </span>


                                        <button
                                            type="button"
                                            className="latest-product-cart"
                                            aria-label={`Ver ${product.name}`}
                                            onClick={() => {

                                                if (product.id) {

                                                    window.location.href =
                                                        `/productos/${product.id}`;

                                                }

                                            }}
                                        >

                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >

                                                <circle
                                                    cx="9"
                                                    cy="20"
                                                    r="1"
                                                />

                                                <circle
                                                    cx="19"
                                                    cy="20"
                                                    r="1"
                                                />

                                                <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6" />

                                            </svg>

                                        </button>

                                    </div>

                                </div>

                            </div>

                        </article>

                    ))}

                </div>


                {/* =====================================================
                    ANIMACIÓN
                ====================================================== */}

                <style>
                    {`
                        @keyframes ry {
                            from {
                                transform: rotateY(0turn);
                            }

                            to {
                                transform: rotateY(1turn);
                            }
                        }
                    `}
                </style>

            </div>
        );
    }
);

CylinderCarousel.displayName =
    "CylinderCarousel";

export default CylinderCarousel;