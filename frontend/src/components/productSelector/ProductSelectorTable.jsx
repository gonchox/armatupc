import ProductSelectorRow
    from "./ProductSelectorRow";

import "../../styles/productSelector/ProductSelectorTable.css";


// =========================================================
// PRODUCT SELECTOR TABLE
// =========================================================

function ProductSelectorTable({
    products,
    columns,
    onSort,
    getSortIndicator,
    onAdd
}) {

    if (
        !products ||
        products.length === 0
    ) {

        return null;

    }


    return (

        <div className="selector-table-wrapper">

            <table className="selector-table">

                <thead>

                    <tr>

                        {/* =====================================
                            IMAGEN
                        ===================================== */}

                        <th
                            className="product-image-column"
                        >

                            Imagen

                        </th>


                        {/* =====================================
                            NOMBRE
                        ===================================== */}

                        <th

                            className="sortable"

                            onClick={() =>
                                onSort(
                                    "name"
                                )
                            }

                        >

                            Nombre

                            <span>

                                {
                                    getSortIndicator(
                                        "name"
                                    )
                                }

                            </span>

                        </th>


                        {/* =====================================
                            ESPECIFICACIONES
                        ===================================== */}

                        {columns.map(
                            (column) => (

                                <th

                                    key={
                                        column.key
                                    }

                                    className="sortable"

                                    onClick={() =>
                                        onSort(
                                            column.key
                                        )
                                    }

                                >

                                    {
                                        column.label
                                    }

                                    <span>

                                        {
                                            getSortIndicator(
                                                column.key
                                            )
                                        }

                                    </span>

                                </th>

                            )
                        )}


                        {/* =====================================
                            PRECIO
                        ===================================== */}

                        <th

                            className="sortable price-column"

                            onClick={() =>
                                onSort(
                                    "price"
                                )
                            }

                        >

                            Precio

                            <span>

                                {
                                    getSortIndicator(
                                        "price"
                                    )
                                }

                            </span>

                        </th>


                        {/* =====================================
                            ACCIÓN
                        ===================================== */}

                        <th>

                            Acción

                        </th>

                    </tr>

                </thead>


                <tbody>

                    {products.map(
                        (product) => (

                            <ProductSelectorRow

                                key={
                                    product.id
                                }

                                product={
                                    product
                                }

                                columns={
                                    columns
                                }

                                onAdd={
                                    onAdd
                                }

                            />

                        )
                    )}

                </tbody>

            </table>

        </div>

    );

}


export default ProductSelectorTable;