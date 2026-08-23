import {
    useState
} from "react";


import CompatibilitySummary
    from "./CompatibilitySummary";

import SummaryStatus
    from "./SummaryStatus";

import SummaryComponents
    from "./SummaryComponents";

import SummaryPower
    from "./SummaryPower";

import SaveBuildModal
    from "./SaveBuildModal";


import {
    saveNamedBuild
} from "../../utils/builder/buildStorage";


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
    power
}) {

    const [
        showSaveModal,
        setShowSaveModal
    ] = useState(false);


    // =====================================================
    // GUARDAR CONFIGURACIÓN
    // =====================================================

    const handleSaveBuild =
        (
            name
        ) => {

            const savedBuild =
                saveNamedBuild(
                    name,
                    build
                );


            if (
                !savedBuild
            ) {

                console.error(
                    "No se pudo guardar la configuración."
                );

                return;

            }


            setShowSaveModal(
                false
            );


            console.log(
                "Configuración guardada:",
                savedBuild
            );

        };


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
                GUARDAR CONFIGURACIÓN
            ================================================= */}

            <button

                className="finish-build-button"

                disabled={
                    compatibility?.compatible === false ||
                    selectedMainCount < 8
                }

                onClick={
                    () =>
                        setShowSaveModal(
                            true
                        )
                }

            >

                💾 Guardar configuración

            </button>


            {/* =================================================
                MODAL
            ================================================= */}

            {
                showSaveModal && (

                    <SaveBuildModal

                        onClose={
                            () =>
                                setShowSaveModal(
                                    false
                                )
                        }

                        onSave={
                            handleSaveBuild
                        }

                    />

                )
            }


        </aside>

    );

}


export default BuildSummary;