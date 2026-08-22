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

    return (

        <tr className="selector-table-row">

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

                    Add

                </button>

            </td>

        </tr>

    );

}


export default ProductSelectorRow;