import {
    FireIcon,
    ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

import "../../styles/statistics/BestDealsSection.css";


function BestDealsSection({ deals }) {

    if (!deals || deals.length === 0) {
        return null;
    }


    const formatPrice = (price, currency) => {

        if (price === null || price === undefined) {
            return "Precio no disponible";
        }

        const currencyCode =
            currency === "USD"
                ? "USD"
                : "PEN";

        return new Intl.NumberFormat("es-PE", {
            style: "currency",
            currency: currencyCode,
            minimumFractionDigits: 2,
        }).format(price);

    };


    return (

        <section className="best-deals-section">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="best-deals-header">

                <div className="best-deals-title-wrapper">

                    <div className="best-deals-icon">
                        <FireIcon />
                    </div>

                    <div>

                        <span className="best-deals-eyebrow">
                            OFERTAS
                        </span>

                        <h2>
                            Mejores precios
                        </h2>

                    </div>

                </div>


                <p className="best-deals-description">
                    Los precios más bajos encontrados
                    actualmente en nuestro catálogo.
                </p>

            </div>


            {/* =================================================
                RANKING
            ================================================= */}

            <div className="best-deals-ranking">

                {deals.map((deal, index) => (

                    <article
                        className="best-deal-row"
                        key={`${deal.productId}-${deal.storeId}`}
                    >

                        {/* POSICIÓN */}

                        <div className="best-deal-position">

                            <span>
                                {String(index + 1).padStart(2, "0")}
                            </span>

                        </div>


                        {/* IMAGEN */}

                        <div className="best-deal-image-wrapper">

                            {deal.imageUrl ? (

                                <img
                                    src={deal.imageUrl}
                                    alt={deal.productName}
                                    className="best-deal-image"
                                />

                            ) : (

                                <div className="best-deal-image-placeholder">
                                    Sin imagen
                                </div>

                            )}

                        </div>


                        {/* INFORMACIÓN */}

                        <div className="best-deal-info">

                            <span className="best-deal-store">
                                {deal.storeName}
                            </span>

                            <h3 className="best-deal-name">
                                {deal.productName}
                            </h3>

                        </div>


                        {/* PRECIO */}

                        <div className="best-deal-price-wrapper">

                            <span className="best-deal-price-label">
                                PRECIO
                            </span>

                            <strong className="best-deal-price">
                                {formatPrice(
                                    deal.price,
                                    deal.currency
                                )}
                            </strong>

                        </div>


                        {/* ACCIÓN */}

                        {deal.productUrl && (

                            <a
                                href={deal.productUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="best-deal-link"
                            >

                                <span>
                                    Ver oferta
                                </span>

                                <ArrowTopRightOnSquareIcon />

                            </a>

                        )}

                    </article>

                ))}

            </div>

        </section>

    );

}


export default BestDealsSection;