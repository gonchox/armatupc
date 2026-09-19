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

            {/* =====================================================
                HEADER
            ===================================================== */}

            <div className="latest-products-header-container">

                <div className="latest-products-header">

                    {/* =================================================
                        LEFT
                    ================================================= */}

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

                            <p className="latest-products-description-mobile">
                                Descubre los productos incorporados
                                recientemente a nuestro catálogo.
                            </p>

                        </div>

                    </div>


                    {/* =================================================
                        RIGHT
                    ================================================= */}

                    <div className="latest-products-header-right">

                        <p className="latest-products-description">
                            Descubre los productos incorporados
                            recientemente a nuestro catálogo.
                        </p>


                        <button
                            type="button"
                            className="latest-products-view-all"
                        >
                            <span>
                                Ver todo
                            </span>

                            <ArrowTopRightOnSquareIcon />
                        </button>

                    </div>

                </div>

            </div>


            {/* =====================================================
                CAROUSEL
                NO SE MODIFICA
            ===================================================== */}

            <div className="latest-products-carousel-wrapper">

                <CylinderCarousel
                    products={products}
                    cardWidth={220}
                    animationDuration={32}
                />

            </div>

        </section>
    );
}

export default LatestProductsSection;