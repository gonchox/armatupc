import "../../styles/productComparison/StoreCard.css";


function StoreCard({
    listing,
    product
}) {

    const isBestPrice =
        listing.bestPrice &&
        listing.active !== false;

    const isActive =
        listing.active !== false;

    const priceDifference =
        isActive &&
            listing.available &&
            !listing.bestPrice &&
            product.bestPrice != null &&
            listing.price != null
            ? Number(listing.price) -
            Number(product.bestPrice)
            : null;


    return (

        <article
            className={`pc-store-card ${isBestPrice ? "pc-store-card-best" : ""
                }`}
        >

            {/* =================================================
                BEST PRICE LABEL
            ================================================= */}

            {isBestPrice && (

                <div className="pc-best-price-label">

                    <span>♛</span>

                    <span>
                        MEJOR PRECIO
                    </span>

                </div>

            )}


            {/* =================================================
                STORE INFORMATION
            ================================================= */}

            <div className="pc-store-main">

                <div className="pc-store-logo">

                    {listing.storeLogo ? (

                        <img
                            src={listing.storeLogo}
                            alt={listing.storeName}
                        />

                    ) : (

                        <span>
                            {listing.storeName
                                ?.charAt(0)
                                .toUpperCase()
                            }
                        </span>

                    )}

                </div>


                <div className="pc-store-info">

                    <h3>
                        {listing.storeName}
                    </h3>


                    <div className="pc-availability">

                        {listing.active === false ? (

                            <span className="pc-unavailable">
                                ● Producto no disponible
                            </span>

                        ) : listing.available === true ? (

                            <span className="pc-available">
                                ● Disponible
                            </span>

                        ) : (

                            <span className="pc-unavailable">
                                ● No disponible
                            </span>

                        )}


                        {isActive &&
                            listing.stock !== null &&
                            listing.stock !== undefined && (

                                <span className="pc-store-stock">
                                    Stock: {listing.stock}
                                </span>

                            )
                        }

                    </div>

                </div>

            </div>


            {/* =================================================
                PRICE
            ================================================= */}

            <div className="pc-store-price">

                <span className="pc-price-label">
                    PRECIO
                </span>


                <strong className="pc-price-value">

                    {listing.currency === "PEN"
                        ? "S/"
                        : listing.currency
                    }

                    {" "}

                    {listing.price != null
                        ? Number(
                            listing.price
                        ).toFixed(2)
                        : "No disponible"
                    }

                </strong>


                {isBestPrice && (

                    <span className="pc-best-price-badge">
                        Mejor precio
                    </span>

                )}


                {priceDifference !== null && (

                    <span className="pc-price-difference">
                        +S/ {priceDifference.toFixed(2)}
                    </span>

                )}

            </div>


            {/* =================================================
                BUTTON
            ================================================= */}

            {isActive && (

                <a
                    href={listing.productUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pc-store-button"
                >

                    <span>
                        Ver tienda
                    </span>

                    <span className="pc-store-button-arrow">
                        →
                    </span>

                </a>

            )}

        </article>

    );

}


export default StoreCard;