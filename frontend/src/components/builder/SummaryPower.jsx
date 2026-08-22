// =========================================================
// SUMMARY POWER
// =========================================================

function SummaryPower({
    build,
    power
}) {

    const {

        consumption:
        powerConsumption,

        psuWattage,

        psuMargin

    } = power;


    // =====================================================
    // ESTADO PSU
    // =====================================================

    const psuStatus =

        !build?.psu

            ? "none"

            : psuMargin === null

                ? "unknown"

                : psuMargin < 0

                    ? "insufficient"

                    : "ok";


    return (

        <div

            className={`power-estimate ${psuStatus === "insufficient"
                    ? "power-estimate-error"
                    : ""
                }`}

        >

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="power-estimate-header">

                <span>

                    ⚡ Consumo estimado

                </span>


                <strong>

                    {
                        powerConsumption
                    }W

                </strong>

            </div>


            {/* =================================================
                INFORMACION
            ================================================= */}

            {
                powerConsumption > 0 ? (

                    <>

                        {
                            build?.psu ? (

                                <div className="power-psu-info">


                                    {/* FUENTE */}

                                    <div>

                                        <span>

                                            Fuente seleccionada

                                        </span>


                                        <strong>

                                            {
                                                psuWattage > 0
                                                    ? `${psuWattage}W`
                                                    : "Consultar"
                                            }

                                        </strong>

                                    </div>


                                    {/* MARGEN */}

                                    {
                                        psuWattage > 0 && (

                                            <div

                                                className={
                                                    psuMargin >= 0
                                                        ? "psu-margin-ok"
                                                        : "psu-margin-error"
                                                }

                                            >

                                                <span>

                                                    {
                                                        psuMargin >= 0
                                                            ? "Margen disponible"
                                                            : "Déficit de potencia"
                                                    }

                                                </span>


                                                <strong>

                                                    {
                                                        Math.abs(
                                                            psuMargin
                                                        )
                                                    }W

                                                </strong>

                                            </div>

                                        )
                                    }


                                </div>

                            ) : (

                                <p>

                                    Selecciona una fuente de poder
                                    para verificar si tiene la
                                    capacidad suficiente.

                                </p>

                            )
                        }

                    </>

                ) : (

                    <p>

                        Calcularemos el consumo cuando
                        seleccionemos los componentes.

                    </p>

                )
            }


            {/* =================================================
                ADVERTENCIA
            ================================================= */}

            {
                psuStatus === "insufficient" && (

                    <div className="power-warning">

                        ⚠ La fuente seleccionada no tiene
                        suficiente potencia para esta configuración.

                    </div>

                )
            }


        </div>

    );

}


export default SummaryPower;