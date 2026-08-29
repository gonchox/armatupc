import {
    getSpecificationValue,
    formatSpecification
} from "../../utils/productSelector/productSelectorHelpers";


// =========================================================
// PRODUCT SELECTOR ROW
// =========================================================

function ProductSelectorRow({
    product,
    columns,
    onAdd
}) {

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

            </td>


            {/* =================================================
                PRODUCTO
            ================================================= */}

            <td>

                <div className="selector-product-name">

                    <strong>

                        {product.name}

                    </strong>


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