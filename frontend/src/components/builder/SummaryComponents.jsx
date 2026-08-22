import {
    getProductPrice
} from "../../utils/builder/productHelpers";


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
                                    getProductPrice(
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
                                                selected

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
                                    getProductPrice(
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
                                                selected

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