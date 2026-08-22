import CompatibilitySummary
    from "./CompatibilitySummary";

import SummaryStatus
    from "./SummaryStatus";

import SummaryComponents
    from "./SummaryComponents";

import SummaryPower
    from "./SummaryPower";


// =========================================================
// BUILD SUMMARY
// =========================================================

function BuildSummary({
    build,
    compatibility,
    mainComponents,
    optionalComponents,
    selectedMainCount,
    mainTotal,
    optionalTotal,
    total,
    power,
    onFinish
}) {


    return (

        <aside className="build-summary">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="summary-header">

                <span>

                    MI PC

                </span>


                <h2>

                    Tu configuración

                </h2>

            </div>


            {/* =================================================
                ESTADO GENERAL
            ================================================= */}

            <SummaryStatus

                compatibility={
                    compatibility
                }

                selectedMainCount={
                    selectedMainCount
                }

            />


            {/* =================================================
                COMPATIBILIDAD
            ================================================= */}

            <CompatibilitySummary

                compatibility={
                    compatibility
                }

            />


            {/* =================================================
                COMPONENTES Y PRECIOS
            ================================================= */}

            <SummaryComponents

                build={
                    build
                }

                mainComponents={
                    mainComponents
                }

                optionalComponents={
                    optionalComponents
                }

                mainTotal={
                    mainTotal
                }

                optionalTotal={
                    optionalTotal
                }

                total={
                    total
                }

            />


            {/* =================================================
                CONSUMO Y FUENTE
            ================================================= */}

            <SummaryPower

                build={
                    build
                }

                power={
                    power
                }

            />


            {/* =================================================
                FINALIZAR
            ================================================= */}

            <button

                className="finish-build-button"

                disabled={
                    compatibility?.compatible === false ||
                    selectedMainCount < 8
                }

                onClick={
                    onFinish
                }

            >

                Revisar configuración →

            </button>


        </aside>

    );

}


export default BuildSummary;