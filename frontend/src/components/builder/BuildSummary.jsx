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


    const [
        saveStatus,
        setSaveStatus
    ] = useState(null);


    // =====================================================
    // GUARDAR CONFIGURACIÓN
    // =====================================================

    const handleSaveBuild =
        (
            name
        ) => {

            try {

                const savedBuild =
                    saveNamedBuild(
                        name,
                        build
                    );


                // =============================================
                // ERROR
                // =============================================

                if (
                    !savedBuild
                ) {

                    console.error(
                        "No se pudo guardar la configuración."
                    );


                    setShowSaveModal(
                        false
                    );


                    setSaveStatus({
                        type: "error",
                        title: "No se pudo guardar",
                        message:
                            "No fue posible guardar tu configuración. Inténtalo nuevamente."
                    });


                    return;

                }


                // =============================================
                // ÉXITO
                // =============================================

                console.log(
                    "Configuración guardada:",
                    savedBuild
                );


                setShowSaveModal(
                    false
                );


                setSaveStatus({
                    type: "success",
                    title: "Configuración guardada",
                    message:
                        `"${name}" se guardó correctamente.`
                });

            } catch (
            error
            ) {

                console.error(
                    "Error al guardar la configuración:",
                    error
                );


                setShowSaveModal(
                    false
                );


                setSaveStatus({
                    type: "error",
                    title: "No se pudo guardar",
                    message:
                        "Ocurrió un error al guardar tu configuración. Inténtalo nuevamente."
                });

            }

        };


    // =====================================================
    // CERRAR RESULTADO
    // =====================================================

    const handleCloseStatus =
        () => {

            setSaveStatus(
                null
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
                MODAL GUARDAR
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


            {/* =================================================
                MODAL RESULTADO
            ================================================= */}

            {
                saveStatus && (

                    <div
                        className="save-build-result-overlay"
                        onClick={
                            handleCloseStatus
                        }
                    >

                        <div
                            className={`save-build-result-modal save-build-result-${saveStatus.type}`}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="save-build-result-title"
                            onClick={
                                (event) =>
                                    event.stopPropagation()
                            }
                        >

                            {/* =================================
                                ICONO
                            ================================= */}

                            <div className="save-build-result-icon">

                                {
                                    saveStatus.type === "success"
                                        ? "✓"
                                        : "!"
                                }

                            </div>


                            {/* =================================
                                CONTENIDO
                            ================================= */}

                            <div className="save-build-result-content">

                                <span className="save-build-result-label">

                                    {
                                        saveStatus.type === "success"
                                            ? "CONFIGURACIÓN"
                                            : "ERROR"
                                    }

                                </span>


                                <h2
                                    id="save-build-result-title"
                                >

                                    {
                                        saveStatus.title
                                    }

                                </h2>


                                <p>

                                    {
                                        saveStatus.message
                                    }

                                </p>

                            </div>


                            {/* =================================
                                ACCIÓN
                            ================================= */}

                            <button

                                type="button"

                                className="save-build-result-button"

                                onClick={
                                    handleCloseStatus
                                }

                            >

                                Entendido

                            </button>

                        </div>

                    </div>

                )

            }


        </aside>

    );

}


export default BuildSummary;