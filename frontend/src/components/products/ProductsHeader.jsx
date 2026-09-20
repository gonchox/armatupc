import React from "react";
import "../../styles/products/ProductsHeader.css";

function ProductsHeader({
    query = "",
    totalElements = 0,
    onBack
}) {
    const hasQuery = Boolean(query?.trim());

    return (
        <div className="products-header-wrapper">

            {/* =========================================
                REGRESAR
            ========================================= */}

            <div className="products-topbar">
                <button
                    type="button"
                    className="back-button"
                    onClick={onBack}
                >
                    <span className="back-arrow">
                        ←
                    </span>

                    <span>
                        Regresar
                    </span>
                </button>
            </div>


            {/* =========================================
                HEADER
            ========================================= */}

            <div className="products-header">

                <div className="products-header-main">

                    <span className="section-label">
                        PRODUCTOS
                    </span>

                    <h1>
                        {hasQuery ? (
                            <>
                                Resultados para{" "}
                                <span className="search-query">
                                    "{query}"
                                </span>
                            </>
                        ) : (
                            <>
                                Todos los{" "}
                                <span>
                                    productos
                                </span>
                            </>
                        )}
                    </h1>

                    <p className="results-count">
                        {totalElements}{" "}
                        {totalElements === 1
                            ? "producto disponible"
                            : "productos disponibles"}
                    </p>

                </div>


                {/* =========================================
                    PROMO
                ========================================= */}

                <div className="products-header-promo">

                    <div className="promo-icon">
                        <span>⚙</span>
                    </div>

                    <div className="promo-content">

                        <strong>
                            Encuentra. Compara. Arma.
                        </strong>

                        <span>
                            Componentes reales. Mejores decisiones.
                        </span>

                    </div>



                </div>

            </div>

        </div>
    );
}

export default ProductsHeader;