import {
    useEffect,
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    getSavedBuilds,
    deleteSavedBuild,
    getSavedBuild,
    saveBuild
} from "../utils/builder/buildStorage";

import {
    calculateBuildSummary
} from "../utils/builder/buildCalculations";

import {
    mainComponents,
    optionalComponents
} from "../config/builderComponents";

import "../styles/SavedBuilds.css";


// =========================================================
// SAVED BUILDS
// =========================================================

function SavedBuilds() {

    const navigate =
        useNavigate();


    const [
        savedBuilds,
        setSavedBuilds
    ] = useState([]);


    // =====================================================
    // CARGAR CONFIGURACIONES
    // =====================================================

    useEffect(() => {

        setSavedBuilds(
            getSavedBuilds()
        );

    }, []);


    // =====================================================
    // ELIMINAR CONFIGURACIÓN
    // =====================================================

    const handleDelete =
        (id) => {

            const confirmed =
                window.confirm(
                    "¿Quieres eliminar esta configuración?"
                );


            if (!confirmed) {

                return;

            }


            deleteSavedBuild(
                id
            );


            setSavedBuilds(
                getSavedBuilds()
            );

        };


    // =====================================================
    // CARGAR CONFIGURACIÓN
    // =====================================================

    const handleLoad =
        (saved) => {

            if (
                !saved ||
                !saved.build
            ) {

                return;

            }


            // =============================================
            // BUILD ACTUAL
            // =============================================

            const currentBuild =
                getSavedBuild();


            const hasCurrentBuild =
                Object.values(
                    currentBuild || {}
                ).some(
                    (value) =>
                        value !== null &&
                        value !== undefined &&
                        (
                            !Array.isArray(value) ||
                            value.length > 0
                        )
                );


            // =============================================
            // CONFIRMAR REEMPLAZO
            // =============================================

            if (
                hasCurrentBuild
            ) {

                const confirmed =
                    window.confirm(

                        "Ya tienes una configuración en construcción. " +
                        "Si cargas esta configuración, la configuración actual será reemplazada. " +
                        "¿Quieres continuar?"

                    );


                if (
                    !confirmed
                ) {

                    return;

                }

            }


            // =============================================
            // GUARDAR COMO BUILD ACTUAL
            // =============================================

            saveBuild(
                saved.build
            );


            // =============================================
            // IR AL BUILDER
            // =============================================

            navigate(
                "/builder"
            );

        };


    // =====================================================
    // CANTIDAD DE COMPONENTES
    // =====================================================

    const getComponentCount =
        (build) => {

            if (
                !build
            ) {

                return 0;

            }


            return Object.values(
                build
            ).filter(
                (
                    product
                ) =>
                    product !== null &&
                    product !== undefined
            ).length;

        };


    // =====================================================
    // RENDER VACÍO
    // =====================================================

    if (
        savedBuilds.length === 0
    ) {

        return (

            <main className="saved-builds-page">

                <div className="saved-builds-header">

                    <span>

                        ARMA TU PC

                    </span>


                    <h1>

                        Mis configuraciones

                    </h1>


                    <p>

                        Aquí encontrarás las configuraciones
                        de PC que hayas guardado.

                    </p>

                </div>


                <section className="saved-builds-empty">

                    <div className="saved-builds-empty-icon">

                        💾

                    </div>


                    <h2>

                        Todavía no tienes configuraciones guardadas

                    </h2>


                    <p>

                        Arma tu PC y guarda una configuración
                        para verla aquí.

                    </p>

                </section>

            </main>

        );

    }


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <main className="saved-builds-page">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="saved-builds-header">

                <span>

                    ARMA TU PC

                </span>


                <h1>

                    Mis configuraciones

                </h1>


                <p>

                    Consulta las configuraciones que
                    has guardado.

                </p>

            </div>


            {/* =================================================
                LISTA
            ================================================= */}

            <section className="saved-builds-list">

                {
                    savedBuilds.map(
                        (
                            saved
                        ) => {

                            const build =
                                saved.build || {};


                            // =============================================
                            // CANTIDAD DE COMPONENTES
                            // =============================================

                            const componentCount =
                                getComponentCount(
                                    build
                                );


                            // =============================================
                            // CALCULAR PRECIO
                            // =============================================

                            /*
                             * Utilizamos exactamente el mismo
                             * motor de cálculo que utiliza el Builder.
                             *
                             * Esto permite manejar correctamente:
                             *
                             * - Componentes únicos
                             * - Múltiples kits de RAM
                             * - Múltiples unidades de Storage
                             * - Componentes opcionales
                             */

                            const summary =
                                calculateBuildSummary(

                                    build,

                                    mainComponents,

                                    optionalComponents

                                );


                            const total =
                                summary.total;


                            return (

                                <article

                                    key={
                                        saved.id
                                    }

                                    className="saved-build-card"

                                >

                                    {/* =================================
                                        INFORMACIÓN
                                    ================================= */}

                                    <div className="saved-build-card-info">

                                        <span className="saved-build-card-label">

                                            CONFIGURACIÓN

                                        </span>


                                        <h2>

                                            {
                                                saved.name
                                            }

                                        </h2>


                                        <p>

                                            {
                                                componentCount
                                            }

                                            /8 componentes

                                        </p>

                                    </div>


                                    {/* =================================
                                        PRECIO
                                    ================================= */}

                                    <div className="saved-build-card-price">

                                        <span>

                                            Precio estimado

                                        </span>


                                        <strong>

                                            S/{" "}

                                            {
                                                total.toFixed(
                                                    2
                                                )
                                            }

                                        </strong>

                                    </div>


                                    {/* =================================
                                        ACCIONES
                                    ================================= */}

                                    <div className="saved-build-card-actions">

                                        <button

                                            type="button"

                                            className="saved-build-load-button"

                                            onClick={() =>
                                                handleLoad(
                                                    saved
                                                )
                                            }

                                        >

                                            Cargar configuración

                                        </button>


                                        <button

                                            type="button"

                                            className="saved-build-delete-button"

                                            onClick={() =>
                                                handleDelete(
                                                    saved.id
                                                )
                                            }

                                        >

                                            Eliminar

                                        </button>

                                    </div>

                                </article>

                            );

                        }
                    )
                }

            </section>

        </main>

    );

}


export default SavedBuilds;