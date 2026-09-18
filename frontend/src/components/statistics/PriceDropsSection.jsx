import {
    ArrowTrendingDownIcon,
    ArrowRightIcon,
    ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

import "../../styles/statistics/PriceDropsSection.css";


function PriceDropsSection({ priceDrops }) {

    if (!priceDrops || priceDrops.length === 0) {
        return null;
    }


    const formatPrice = (price, currency) => {

        if (price === null || price === undefined) {
            return "—";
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


    const formatPercentage = (percentage) => {

        if (
            percentage === null ||
            percentage === undefined
        ) {
            return "—";
        }

        return Number(percentage).toFixed(1);
    };


    return (

        <section className="price-drops-section">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="price-drops-header">

                <div className="price-drops-title-wrapper">

                    <div className="price-drops-icon">
                        <ArrowTrendingDownIcon />
                    </div>

                    <div>

                        <span className="price-drops-eyebrow">
                            TENDENCIAS
                        </span>

                        <h2>
                            Bajaron de precio
                        </h2>

                    </div>

                </div>


                <p className="price-drops-description">
                    Productos que recientemente redujeron
                    su precio en alguna de nuestras tiendas.
                </p>

            </div>


            {/* =================================================
                PRICE CHANGES
            ================================================= */}

            <div className="price-drops-list">

                {priceDrops.map((item, index) => (

                    <article
                        className="price-drop-item"
                        key={`${item.productId}-${item.storeId}-${index}`}
                    >

                        {/* =================================================
                            PRODUCT
                        ================================================= */}

                        <div className="price-drop-product">

                            <div className="price-drop-image-wrapper">

                                {item.imageUrl ? (

                                    <img
                                        src={item.imageUrl}
                                        alt={item.productName}
                                        className="price-drop-image"
                                    />

                                ) : (

                                    <div className="price-drop-image-placeholder">
                                        <ArrowTrendingDownIcon />
                                    </div>

                                )}

                            </div>


                            <div className="price-drop-product-info">

                                <span className="price-drop-store">
                                    {item.storeName}
                                </span>

                                <h3>
                                    {item.productName}
                                </h3>

                            </div>

                        </div>


                        {/* =================================================
                            PRICE COMPARISON
                        ================================================= */}

                        <div className="price-drop-comparison">

                            <div className="price-drop-old-price">

                                <span>
                                    ANTES
                                </span>

                                <strong>
                                    {formatPrice(
                                        item.previousPrice,
                                        item.currency
                                    )}
                                </strong>

                            </div>


                            <ArrowRightIcon
                                className="price-drop-arrow"
                            />


                            <div className="price-drop-new-price">

                                <span>
                                    AHORA
                                </span>

                                <strong>
                                    {formatPrice(
                                        item.currentPrice,
                                        item.currency
                                    )}
                                </strong>

                            </div>

                        </div>


                        {/* =================================================
                            SAVING
                        ================================================= */}

                        <div className="price-drop-saving">

                            <strong>
                                -{formatPercentage(
                                    item.dropPercentage
                                )}%
                            </strong>

                            <span>
                                Ahorras{" "}
                                {formatPrice(
                                    item.difference,
                                    item.currency
                                )}
                            </span>

                        </div>


                        {/* =================================================
                            LINK
                        ================================================= */}

                        {item.productUrl && (

                            <a
                                href={item.productUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="price-drop-link"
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


export default PriceDropsSection;