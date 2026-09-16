import Header from "../components/Header";

import "../styles/Builder.css";

import {
    useBuildCompatibility
} from "../hooks/useBuildCompatibility";

import {
    mainComponents,
    optionalComponents
} from "../config/builderComponents";

import {
    calculateBuildSummary
} from "../utils/builder/buildCalculations";

import BuilderComponentRow
    from "../components/builder/BuilderComponentRow";

import BuildSummary
    from "../components/builder/BuildSummary";

import {
    useBuilder
} from "../hooks/useBuilder";

import Footer from "../components/Footer";


// =========================================================
// BUILDER
// =========================================================

function Builder() {


    // =====================================================
    // BUILD / ACCIONES
    // =====================================================

    const {
        build,
        handleSelect,
        handleRemove
    } = useBuilder();


    // =====================================================
    // COMPATIBILIDAD
    // =====================================================

    const {
        compatibility
    } = useBuildCompatibility(
        build
    );


    // =====================================================
    // RESUMEN Y CÁLCULOS
    // =====================================================

    const buildSummary =
        calculateBuildSummary(
            build,
            mainComponents,
            optionalComponents
        );


    const {
        mainTotal,
        optionalTotal,
        total,
        selectedMainCount,
        power
    } = buildSummary;


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="builder-page">


            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            <main className="builder-container">


                {/* =================================================
                    CABECERA DEL BUILDER
                ================================================= */}

                <section className="builder-header">

                    <div>

                        <span className="builder-label">

                            CONSTRUCTOR DE PC

                        </span>


                        <h1>

                            Construye tu PC

                        </h1>


                        <p>

                            Selecciona tus componentes y
                            encuentra la mejor combinación
                            de precio y rendimiento.

                        </p>

                    </div>


                    {/* =================================================
                        ESTADO / PRECIO
                    ================================================= */}

                    <div className="builder-status">

                        <span>

                            {selectedMainCount}/8 componentes

                        </span>


                        <strong>

                            S/ {total.toFixed(2)}

                        </strong>

                    </div>

                </section>


                {/* =================================================
                    LAYOUT PRINCIPAL
                ================================================= */}

                <section className="builder-layout">


                    {/* =================================================
                        COMPONENTES
                    ================================================= */}

                    <div className="builder-components">


                        {/* =================================================
                            COMPONENTES PRINCIPALES
                        ================================================= */}

                        <div className="builder-section-title">

                            <div>

                                <span>

                                    COMPONENTES PRINCIPALES

                                </span>


                                <h2>

                                    Elige las piezas de tu SETUP

                                </h2>

                            </div>

                        </div>


                        <div className="component-list">

                            {
                                mainComponents.map(
                                    (
                                        component,
                                        index
                                    ) => (

                                        <BuilderComponentRow

                                            key={
                                                component.key
                                            }

                                            component={
                                                component
                                            }

                                            index={
                                                index
                                            }

                                            selected={
                                                build[
                                                component.key
                                                ]
                                            }

                                            isOptional={
                                                false
                                            }

                                            onSelect={
                                                handleSelect
                                            }

                                            onRemove={
                                                handleRemove
                                            }

                                        />

                                    )
                                )
                            }

                        </div>


                        {/* =================================================
                            COMPONENTES OPCIONALES
                        ================================================= */}

                        <div className="builder-section-title optional-section-title">

                            <div>

                                <span>

                                    OPCIONALES

                                </span>


                                <h2>

                                    Completa tu setup

                                </h2>


                                <p>

                                    Agrega estos elementos
                                    solo si los necesitas.

                                </p>

                            </div>

                        </div>


                        <div className="component-list optional-list">

                            {
                                optionalComponents.map(
                                    (
                                        component,
                                        index
                                    ) => (

                                        <BuilderComponentRow

                                            key={
                                                component.key
                                            }

                                            component={
                                                component
                                            }

                                            index={
                                                index
                                            }

                                            selected={
                                                build[
                                                component.key
                                                ]
                                            }

                                            isOptional={
                                                true
                                            }

                                            onSelect={
                                                handleSelect
                                            }

                                            onRemove={
                                                handleRemove
                                            }

                                        />

                                    )
                                )
                            }

                        </div>


                    </div>


                    {/* =================================================
                        RESUMEN
                    ================================================= */}

                    <BuildSummary

                        build={
                            build
                        }

                        compatibility={
                            compatibility
                        }

                        mainComponents={
                            mainComponents
                        }

                        optionalComponents={
                            optionalComponents
                        }

                        selectedMainCount={
                            selectedMainCount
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

                        power={
                            power
                        }

                        onFinish={() => {

                            console.log(
                                "Revisar configuración"
                            );

                        }}

                    />


                </section>


                {/* =================================================
                    CONSEJO
                ================================================= */}

                <section className="builder-tip">


                    <div className="tip-icon">

                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brick-wall-shield"><path d="M12 9v1.258" /><path d="M16 3v5.46" /><path d="M21 9.118V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5.75" /><path d="M22 17.5c0 2.499-1.75 3.749-3.83 4.474a.5.5 0 0 1-.335-.005c-2.085-.72-3.835-1.97-3.835-4.47V14a.5.5 0 0 1 .5-.499c1 0 2.25-.6 3.12-1.36a.6.6 0 0 1 .76-.001c.875.765 2.12 1.36 3.12 1.36a.5.5 0 0 1 .5.5z" /><path d="M3 15h7" /><path d="M3 9h12.142" /><path d="M8 15v6" /><path d="M8 3v6" /></svg>

                    </div>


                    <div>

                        <strong>

                            Construye con confianza

                        </strong>


                        <p>

                            ArmaTuPC verificará la compatibilidad
                            entre tus componentes antes de finalizar
                            tu configuración.

                        </p>

                    </div>


                </section>


            </main>

            <Footer />
        </div>

    );

}


export default Builder;