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
                            CPU — IMAGEN + NOMBRE
                        ===================================== */}

                        <th
                            className="cpu-column sortable"
                            colSpan={2}
                            onClick={() =>
                                onSort("name")
                            }
                        >

                            <span className="table-header-label">
                                CPU
                            </span>

                            <span className="table-sort-indicator">
                                {
                                    getSortIndicator("name")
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

                                    <span className="table-header-label">
                                        {
                                            column.label
                                        }
                                    </span>

                                    <span className="table-sort-indicator">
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
                                onSort("price")
                            }
                        >

                            <span className="table-header-label">
                                Precio
                            </span>

                            <span className="table-sort-indicator">
                                {
                                    getSortIndicator("price")
                                }
                            </span>

                        </th>


                        {/* =====================================
                            ACCIÓN
                        ===================================== */}

                        <th className="action-column">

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