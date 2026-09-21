import "../../styles/productComparison/ComparisonBestPrice.css";


function ProductBestPrice({ product }) {

    const bestPrice =
        product.bestPrice != null
            ? Number(product.bestPrice)
            : null;


    const prices =
        product.listings
            ?.filter(
                listing =>
                    listing.active !== false &&
                    listing.price != null
            )
            .map(
                listing => Number(listing.price)
            ) || [];


    const highestPrice =
        prices.length > 0
            ? Math.max(...prices)
            : null;


    const savings =
        bestPrice != null &&
            highestPrice != null &&
            highestPrice > bestPrice
            ? highestPrice - bestPrice
            : 0;


    return (

        <div className="comparison-best-price">


            {/* =================================================
                BEST PRICE
            ================================================= */}

            <div className="best-price-main">

                <div className="best-price-icon">
                    ♛
                </div>


                <div className="best-price-content">

                    <span className="best-price-label">
                        Mejor precio
                    </span>


                    <strong className="best-price-value">

                        {bestPrice != null
                            ? `S/ ${bestPrice.toFixed(2)}`
                            : "Precio no disponible"
                        }

                    </strong>

                </div>

            </div>


            {/* =================================================
                BEST OFFER
            ================================================= */}

            {bestPrice != null && (

                <div className="best-price-offer">

                    <span className="best-price-offer-icon">
                        ◆
                    </span>

                    <span>
                        Mejor oferta
                    </span>

                </div>

            )}


            {/* =================================================
                SAVINGS
            ================================================= */}

            {savings > 0 && (

                <div className="best-price-saving">

                    <div className="best-price-saving-icon">
                        ⚡
                    </div>


                    <div>

                        <span>
                            Ahorra hasta
                        </span>

                        <strong>
                            S/ {savings.toFixed(2)}
                        </strong>

                    </div>

                </div>

            )}

        </div>

    );

}


export default ProductBestPrice;