import { useNavigate } from "react-router-dom";

import {
    getProductPrice,
    getProductAvailability,
    getProductStore,
    getProductStock,
    getProductUrl
} from "../../utils/builder/productHelpers";


// =========================================================
// SELECTED PRODUCT
// =========================================================

function SelectedProduct({
    component,
    selected,
    itemIndex,
    onRemove
}) {

    const navigate = useNavigate();


    const selectedPrice =
        getProductPrice(
            selected
        );


    const productUrl =
        getProductUrl(
            selected
        );


    const productStore =
        getProductStore(
            selected
        );


    const productStock =
        getProductStock(
            selected
        );


    // =====================================================
    // IR A ESPECIFICACIONES DEL PRODUCTO
    // =====================================================

    const handleOpenProduct = () => {

        if (!selected?.slug) {
            return;
        }

        navigate(
            `/comparacion/${selected.slug}`
        );

    };


    return (

        <div className="selected-product">


            {/* =================================================
                IMAGEN DEL PRODUCTO
            ================================================= */}

            <div className="selected-product-image">

                {
                    selected?.imageUrl ? (

                        <img
                            src={selected.imageUrl}
                            alt={selected.name}
                        />

                    ) : (

                        <div className="selected-product-image-placeholder">
                            —
                        </div>

                    )
                }

            </div>


            {/* =================================================
                INFORMACION DEL PRODUCTO
            ================================================= */}

            <div className="selected-product-main">

                <div className="selected-product-name-row">

                    <button
                        type="button"
                        className="selected-product-name-button"
                        onClick={handleOpenProduct}
                        title="Ver especificaciones del producto"
                    >

                        <strong>
                            {selected.name}
                        </strong>

                    </button>

                </div>


                {
                    selected.brandName && (

                        <span className="selected-product-brand">

                            {selected.brandName}

                        </span>

                    )
                }


                {
                    selected.sku && (

                        <span className="selected-product-sku">

                            SKU: {selected.sku}

                        </span>

                    )
                }

            </div>


            {/* =================================================
                INFORMACION COMERCIAL
            ================================================= */}

            <div className="selected-product-commercial">


                {/* =================================================
                    PRECIO
                ================================================= */}

                <div className="selected-product-commercial-item">

                    <span className="commercial-label">

                        Precio

                    </span>


                    <strong className="selected-product-price">

                        {
                            selectedPrice > 0

                                ? `S/ ${selectedPrice.toFixed(2)}`

                                : "Consultar"
                        }

                    </strong>

                </div>


                {/* =================================================
                    DISPONIBILIDAD
                ================================================= */}

                <div className="selected-product-commercial-item">

                    <span className="commercial-label">

                        Disponibilidad

                    </span>


                    <strong

                        className={`availability-value ${selected.available === false
                            ? "availability-unavailable"
                            : "availability-available"
                            }`}

                    >

                        <span className="availability-dot"></span>


                        {
                            getProductAvailability(
                                selected
                            )
                        }

                    </strong>


                    {
                        productStock !== null && (

                            <small className="stock-value">

                                {productStock}
                                {" "}unidad(es)

                            </small>

                        )
                    }

                </div>


                {/* =================================================
                    TIENDA
                ================================================= */}

                <div className="selected-product-commercial-item">

                    <span className="commercial-label">

                        Tienda

                    </span>


                    {
                        productUrl ? (

                            <a
                                href={productUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="selected-product-store"
                                title={`Ver producto en ${productStore}`}
                            >

                                {productStore}

                            </a>

                        ) : (

                            <span className="selected-product-store">

                                {productStore}

                            </span>

                        )
                    }

                </div>


            </div>


            {/* =================================================
                ACCIONES
            ================================================= */}

            <div className="selected-product-actions">

                <button
                    type="button"
                    className="remove-button"
                    onClick={() =>
                        onRemove(
                            component.key,
                            itemIndex
                        )
                    }
                    aria-label={
                        `Eliminar ${component.name}`
                    }
                    title="Eliminar"
                >

                    ×

                </button>

            </div>


        </div>

    );

}


export default SelectedProduct;