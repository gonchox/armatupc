import {
    getProductPrice
} from "../../utils/builder/productHelpers";


// =========================================================
// OBTENER PRECIO DEL COMPONENTE
// =========================================================

const getComponentPrice = (
    selected
) => {

    // -----------------------------------------------------
    // No seleccionado
    // -----------------------------------------------------

    if (!selected) {

        return 0;

    }


    // -----------------------------------------------------
    // Múltiples productos
    //
    // RAM:
    // [RAM 1, RAM 2]
    //
    // STORAGE:
    // [SSD 1, SSD 2]
    // -----------------------------------------------------

    if (
        Array.isArray(selected)
    ) {

        return selected.reduce(
            (
                total,
                product
            ) => {

                return (
                    total +
                    getProductPrice(
                        product
                    )
                );

            },
            0
        );

    }


    // -----------------------------------------------------
    // Producto único
    //
    // CPU
    // GPU
    // Motherboard
    // Case
    // PSU
    // etc.
    // -----------------------------------------------------

    return getProductPrice(
        selected
    );

};


// =========================================================
// SUMMARY COMPONENTS
// =========================================================

function SummaryComponents({
    build,
    mainComponents,
    optionalComponents,
    mainTotal,
    optionalTotal,
    total
}) {


    return (

        <>

            {/* =================================================
                COMPONENTES PRINCIPALES
            ================================================= */}

            <div className="summary-group">

                <div className="summary-group-title">

                    Componentes principales

                </div>


                <div className="summary-components">

                    {
                        mainComponents.map(
                            (
                                component
                            ) => {

                                const selected =
                                    build[
                                    component.key
                                    ];


                                const price =
                                    getComponentPrice(
                                        selected
                                    );


                                return (

                                    <div

                                        className="summary-item"

                                        key={
                                            component.key
                                        }

                                    >

                                        <span>

                                            {
                                                component.name
                                            }

                                        </span>


                                        <strong>

                                            {
                                                (
                                                    Array.isArray(selected)
                                                        ? selected.length > 0
                                                        : !!selected
                                                )
                                                    ? price > 0
                                                        ? `S/ ${price.toFixed(2)}`
                                                        : "Seleccionado"
                                                    : "—"
                                            }

                                        </strong>

                                    </div>

                                );

                            }
                        )
                    }

                </div>

            </div>


            {/* =================================================
                OPCIONALES
            ================================================= */}

            <div className="summary-group optional-summary">

                <div className="summary-group-title">

                    Opcionales

                </div>


                <div className="summary-components">

                    {
                        optionalComponents.map(
                            (
                                component
                            ) => {

                                const selected =
                                    build[
                                    component.key
                                    ];


                                const price =
                                    getComponentPrice(
                                        selected
                                    );


                                return (

                                    <div

                                        className="summary-item"

                                        key={
                                            component.key
                                        }

                                    >

                                        <span>

                                            {
                                                component.name
                                            }

                                        </span>


                                        <strong>

                                            {
                                                (
                                                    Array.isArray(selected)
                                                        ? selected.length > 0
                                                        : !!selected
                                                )
                                                    ? price > 0
                                                        ? `S/ ${price.toFixed(2)}`
                                                        : "Seleccionado"
                                                    : "—"
                                            }

                                        </strong>

                                    </div>

                                );

                            }
                        )
                    }

                </div>

            </div>


            {/* =================================================
                DESGLOSE DE PRECIO
            ================================================= */}

            <div className="summary-price-breakdown">

                <div>

                    <span>

                        PC

                    </span>


                    <strong>

                        S/ {
                            mainTotal.toFixed(2)
                        }

                    </strong>

                </div>


                <div>

                    <span>

                        Opcionales

                    </span>


                    <strong>

                        S/ {
                            optionalTotal.toFixed(2)
                        }

                    </strong>

                </div>

            </div>


            {/* =================================================
                TOTAL
            ================================================= */}

            <div className="summary-total">

                <span>

                    Precio estimado

                </span>


                <strong>

                    S/ {
                        total.toFixed(2)
                    }

                </strong>

            </div>

        </>

    );

}


export default SummaryComponents;