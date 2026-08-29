// =========================================================
// PRODUCT OFFERS MODAL
// =========================================================

function ProductOffersModal({
    product,
    offers,
    loading,
    error,
    onClose,
    onSelectOffer
}) {

    // =========================================================
    // NO MOSTRAR
    // =========================================================

    if (!product) {

        return null;

    }


    // =========================================================
    // MEJOR OFERTA
    // =========================================================

    const bestOffers =
        offers.filter(
            offer =>
                offer.bestPrice
        );


    // =========================================================
    // OTRAS OFERTAS
    // =========================================================

    const otherOffers =
        offers.filter(
            offer =>
                !offer.bestPrice
        );


    return (

        <div
            className="offers-modal-overlay"
            onClick={
                onClose
            }
        >

            <div
                className="offers-modal"
                onClick={
                    event =>
                        event.stopPropagation()
                }
            >

                {/* =================================================
                    HEADER
                ================================================= */}

                <div
                    className="offers-modal-header"
                >

                    <div>

                        <span
                            className="offers-modal-label"
                        >

                            COMPARACIÓN DE PRECIOS

                        </span>


                        <h2>

                            {
                                product.name
                            }

                        </h2>


                        {
                            product.brandName && (

                                <span
                                    className="offers-modal-brand"
                                >

                                    {
                                        product.brandName
                                    }

                                </span>

                            )
                        }


                        <p>

                            Selecciona la tienda donde
                            deseas comprar este componente.

                        </p>

                    </div>


                    <button
                        type="button"
                        className="offers-modal-close"
                        onClick={
                            onClose
                        }
                    >

                        ×

                    </button>

                </div>


                {/* =================================================
                    LOADING
                ================================================= */}

                {
                    loading && (

                        <div
                            className="offers-loading"
                        >

                            <div
                                className="offers-spinner"
                            ></div>


                            <p>

                                Buscando ofertas...

                            </p>

                        </div>

                    )
                }


                {/* =================================================
                    ERROR
                ================================================= */}

                {
                    !loading &&
                    error && (

                        <div
                            className="offers-error"
                        >

                            <strong>

                                No pudimos obtener
                                las ofertas

                            </strong>


                            <p>

                                {
                                    error
                                }

                            </p>

                        </div>

                    )
                }


                {/* =================================================
                    OFERTAS
                ================================================= */}

                {
                    !loading &&
                    !error &&
                    offers.length > 0 && (

                        <div
                            className="offers-content"
                        >


                            {/* =====================================
                                MEJOR PRECIO
                            ===================================== */}

                            {
                                bestOffers.length > 0 && (

                                    <div
                                        className="best-offer-section"
                                    >

                                        <div
                                            className="offer-section-label"
                                        >

                                            ★ MEJOR PRECIO

                                        </div>


                                        {
                                            bestOffers.map(
                                                (
                                                    offer,
                                                    index
                                                ) => (

                                                    <OfferCard
                                                        key={
                                                            offer.listingId ||
                                                            `best-${index}`
                                                        }
                                                        offer={
                                                            offer
                                                        }
                                                        product={
                                                            product
                                                        }
                                                        best
                                                        onSelectOffer={
                                                            onSelectOffer
                                                        }
                                                    />

                                                )
                                            )
                                        }

                                    </div>

                                )
                            }


                            {/* =====================================
                                OTRAS OFERTAS
                            ===================================== */}

                            {
                                otherOffers.length > 0 && (

                                    <div
                                        className="other-offers-section"
                                    >

                                        <div
                                            className="offer-section-heading"
                                        >

                                            <div>

                                                <span
                                                    className="offer-section-label"
                                                >

                                                    OTRAS OFERTAS

                                                </span>


                                                <h3>

                                                    Otras tiendas

                                                </h3>

                                            </div>


                                            <span>

                                                {
                                                    otherOffers.length
                                                }

                                                {" "}

                                                ofertas

                                            </span>

                                        </div>


                                        <div
                                            className="offers-list"
                                        >

                                            {
                                                otherOffers.map(
                                                    (
                                                        offer,
                                                        index
                                                    ) => (

                                                        <OfferCard
                                                            key={
                                                                offer.listingId ||
                                                                `other-${index}`
                                                            }
                                                            offer={
                                                                offer
                                                            }
                                                            product={
                                                                product
                                                            }
                                                            onSelectOffer={
                                                                onSelectOffer
                                                            }
                                                        />

                                                    )
                                                )
                                            }

                                        </div>

                                    </div>

                                )
                            }

                        </div>

                    )
                }


                {/* =================================================
                    SIN OFERTAS
                ================================================= */}

                {
                    !loading &&
                    !error &&
                    offers.length === 0 && (

                        <div
                            className="offers-empty"
                        >

                            <div
                                className="offers-empty-icon"
                            >

                                🛒

                            </div>


                            <h3>

                                No hay ofertas disponibles

                            </h3>


                            <p>

                                No encontramos tiendas con
                                precios disponibles para este producto.

                            </p>

                        </div>

                    )
                }


                {/* =================================================
                    FOOTER
                ================================================= */}

                <div
                    className="offers-modal-footer"
                >

                    <span>

                        Puedes elegir cualquier oferta disponible.

                    </span>


                    <button
                        type="button"
                        onClick={
                            onClose
                        }
                    >

                        Cancelar

                    </button>

                </div>

            </div>

        </div>

    );

}


// =========================================================
// OFFER CARD
// =========================================================

function OfferCard({
    offer,
    product,
    best = false,
    onSelectOffer
}) {

    const price =
        offer.price != null
            ? Number(
                offer.price
            )
            : null;


    const bestPrice =
        product.bestPrice?.price != null
            ? Number(
                product.bestPrice.price
            )
            : null;


    const difference =
        price != null &&
            bestPrice != null &&
            price > bestPrice

            ? price - bestPrice

            : null;


    const canSelect =
        offer.available &&
        price != null;


    return (

        <div
            className={
                `offer-card ${best
                    ? "best-offer"
                    : ""
                }`
            }
        >


            {/* =================================================
                TIENDA
            ================================================= */}

            <div
                className="offer-store"
            >

                {
                    offer.storeLogo && (

                        <img
                            src={
                                offer.storeLogo
                            }
                            alt={
                                offer.storeName
                            }
                        />

                    )
                }


                <div>

                    <strong>

                        {
                            offer.storeName ||
                            "Tienda"
                        }

                    </strong>


                    {
                        best ? (

                            <span
                                className="best-offer-badge"
                            >

                                ★ Mejor precio

                            </span>

                        ) : (

                            <span
                                className={
                                    offer.available
                                        ? "stock-available"
                                        : "stock-unavailable"
                                }
                            >

                                {
                                    offer.available
                                        ? "● Disponible"
                                        : "● No disponible"
                                }

                            </span>

                        )
                    }

                </div>

            </div>


            {/* =================================================
                PRECIO
            ================================================= */}

            <div
                className="offer-price"
            >

                {
                    price != null ? (

                        <>

                            <strong>

                                S/{" "}

                                {
                                    price.toFixed(2)
                                }

                            </strong>


                            {
                                difference != null && (

                                    <span
                                        className="offer-difference"
                                    >

                                        + S/{" "}

                                        {
                                            difference.toFixed(2)
                                        }

                                    </span>

                                )
                            }

                        </>

                    ) : (

                        <strong>

                            Sin precio

                        </strong>

                    )
                }

            </div>


            {/* =================================================
                STOCK
            ================================================= */}

            <div
                className="offer-stock"
            >

                {
                    offer.available ? (

                        <span
                            className="stock-available"
                        >

                            ● Disponible

                        </span>

                    ) : (

                        <span
                            className="stock-unavailable"
                        >

                            ● No disponible

                        </span>

                    )
                }

            </div>


            {/* =================================================
                ELEGIR
            ================================================= */}

            <button
                type="button"
                className={
                    `offer-select-button ${best
                        ? "best"
                        : ""
                    }`
                }
                disabled={
                    !canSelect
                }
                onClick={() =>
                    onSelectOffer(
                        offer
                    )
                }
            >

                Elegir

            </button>

        </div>

    );

}


export default ProductOffersModal;