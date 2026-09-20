import { useNavigate } from "react-router-dom";

import {
    getSpecificationValue,
    formatSpecification
} from "../../utils/productSelector/productSelectorHelpers";

import "../../styles/productSelector/ProductSelectorRow.css";

// =========================================================
// PRODUCT SELECTOR ROW
// =========================================================

function ProductSelectorRow({
    product,
    columns,
    onAdd
}) {

    const navigate = useNavigate();


    // =====================================================
    // COMPATIBILIDAD
    // =====================================================

    const compatibility =
        product.compatibility || null;


    const errors =
        compatibility?.errors || [];


    const warnings =
        compatibility?.warnings || [];


    const hasErrors =
        errors.length > 0;


    const hasWarnings =
        warnings.length > 0;


    const isCompatible =
        compatibility &&
        !hasErrors;


    // =====================================================
    // COMPARACIÓN
    // =====================================================

    const handleOpenComparison = () => {

        if (!product?.slug) {
            return;
        }

        navigate(
            `/comparacion/${product.slug}`
        );

    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <tr
            className={
                `selector-table-row ${hasErrors
                    ? "selector-row-incompatible"
                    : hasWarnings
                        ? "selector-row-warning"
                        : ""
                }`
            }
        >

            {/* =================================================
                IMAGEN
            ================================================= */}

            <td>

                <button
                    type="button"
                    className="selector-product-image-button"
                    onClick={handleOpenComparison}
                    aria-label={`Ver detalles de ${product.name}`}
                >

                    <div className="selector-table-image">

                        {product.imageUrl ? (

                            <img
                                src={product.imageUrl}
                                alt={product.name}
                            />

                        ) : (

                            <span>
                                —
                            </span>

                        )}

                    </div>

                </button>

            </td>


            {/* =================================================
                PRODUCTO
            ================================================= */}

            <td>

                <div className="selector-product-name">

                    <button
                        type="button"
                        className="selector-product-name-button"
                        onClick={handleOpenComparison}
                    >

                        <strong>

                            {product.name}

                        </strong>

                    </button>


                    {product.brandName && (

                        <span>

                            {product.brandName}

                        </span>

                    )}


                    {product.sku && (

                        <small>

                            SKU:{" "}

                            {product.sku}

                        </small>

                    )}


                    {/* =================================================
                        ESTADO DE COMPATIBILIDAD
                    ================================================= */}

                    {hasErrors && (

                        <div className="product-compatibility compatibility-error">

                            <div className="compatibility-status">

                                <span className="compatibility-icon">

                                    ❌

                                </span>

                                <strong>

                                    No compatible

                                </strong>

                            </div>


                            <div className="compatibility-messages">

                                {errors.map(
                                    (
                                        issue,
                                        index
                                    ) => (

                                        <span
                                            key={
                                                `${issue.message}-${index}`
                                            }
                                            className="compatibility-message"
                                        >

                                            {issue.message}

                                        </span>

                                    )
                                )}

                            </div>

                        </div>

                    )}


                    {!hasErrors && hasWarnings && (

                        <div className="product-compatibility compatibility-warning">

                            <div className="compatibility-status">

                                <span className="compatibility-icon">

                                    ⚠️

                                </span>

                                <strong>

                                    Advertencia

                                </strong>

                            </div>


                            <div className="compatibility-messages">

                                {warnings.map(
                                    (
                                        issue,
                                        index
                                    ) => (

                                        <span
                                            key={
                                                `${issue.message}-${index}`
                                            }
                                            className="compatibility-message"
                                        >

                                            {issue.message}

                                        </span>

                                    )
                                )}

                            </div>

                        </div>

                    )}


                    {isCompatible &&
                        !hasWarnings && (

                            <div className="product-compatibility compatibility-success">

                                <div className="compatibility-status">

                                    <span className="compatibility-icon">

                                        ✓

                                    </span>

                                    <strong>

                                        Compatible

                                    </strong>

                                </div>

                            </div>

                        )}

                </div>

            </td>


            {/* =================================================
                ESPECIFICACIONES
            ================================================= */}

            {columns.map(
                (column) => (

                    <td
                        key={
                            column.key
                        }
                    >

                        {
                            formatSpecification(
                                getSpecificationValue(
                                    product,
                                    column.key
                                )
                            )
                        }

                    </td>

                )
            )}


            {/* =================================================
                PRECIO
            ================================================= */}

            <td className="price-column">

                <div className="selector-table-price">

                    {
                        product.bestPrice?.price != null

                            ? (

                                <>

                                    <strong>

                                        S/{" "}

                                        {
                                            Number(
                                                product
                                                    .bestPrice
                                                    .price
                                            ).toFixed(2)
                                        }

                                    </strong>


                                    {
                                        product.bestPrice.storeName && (

                                            <span>

                                                {
                                                    product
                                                        .bestPrice
                                                        .storeName
                                                }

                                            </span>

                                        )
                                    }

                                </>

                            )

                            : (

                                <strong>

                                    Sin precio

                                </strong>

                            )
                    }

                </div>

            </td>


            {/* =================================================
                ACCIÓN
            ================================================= */}

            <td>

                <button

                    type="button"

                    className="selector-add-button"

                    onClick={() =>
                        onAdd(
                            product
                        )
                    }

                >

                    Ver ofertas

                </button>

            </td>

        </tr>

    );

}


export default ProductSelectorRow;