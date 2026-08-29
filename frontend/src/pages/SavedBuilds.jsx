import {
    useEffect,
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";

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


/* =========================================================
   SAVED BUILDS
========================================================= */

function SavedBuilds() {

    const navigate =
        useNavigate();


    const [
        savedBuilds,
        setSavedBuilds
    ] = useState([]);


    /* =========================================================
       CARGAR CONFIGURACIONES
    ========================================================= */

    useEffect(() => {

        setSavedBuilds(
            getSavedBuilds()
        );

    }, []);


    /* =========================================================
       ELIMINAR CONFIGURACIÓN
    ========================================================= */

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


    /* =========================================================
       CARGAR CONFIGURACIÓN
    ========================================================= */

    const handleLoad =
        (saved) => {

            if (
                !saved ||
                !saved.build
            ) {

                return;

            }


            /* =============================================
               BUILD ACTUAL
            ============================================= */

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


            /* =============================================
               CONFIRMAR REEMPLAZO
            ============================================= */

            if (hasCurrentBuild) {

                const confirmed =
                    window.confirm(

                        "Ya tienes una configuración en construcción. " +
                        "Si cargas esta configuración, la configuración actual será reemplazada. " +
                        "¿Quieres continuar?"

                    );


                if (!confirmed) {

                    return;

                }

            }


            /* =============================================
               GUARDAR COMO BUILD ACTUAL
            ============================================= */

            saveBuild(
                saved.build
            );


            /* =============================================
               IR AL BUILDER
            ============================================= */

            navigate(
                "/builder"
            );

        };


    /* =========================================================
       CANTIDAD DE COMPONENTES
    ========================================================= */

    const getComponentCount =
        (build) => {

            if (!build) {

                return 0;

            }


            return Object.values(
                build
            ).filter(
                (product) =>
                    product !== null &&
                    product !== undefined
            ).length;

        };


    /* =========================================================
       RENDER
    ========================================================= */

    return (

        <div className="saved-builds-wrapper">

            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            {/* =================================================
                PAGE
            ================================================= */}

            <main className="saved-builds-page">


                {/* =================================================
                    BACKGROUND DECORATION
                ================================================= */}

                <div className="saved-builds-orb saved-builds-orb-one"></div>

                <div className="saved-builds-orb saved-builds-orb-two"></div>


                <div className="saved-builds-content">


                    {/* =================================================
                        HEADER DE LA PÁGINA
                    ================================================= */}

                    <header className="saved-builds-header">

                        <span className="saved-builds-eyebrow">

                            CONFIGURACIONES

                        </span>


                        <h1>

                            Mis configuraciones

                        </h1>


                        <p>

                            Tus PCs guardadas, listas para volver
                            a construir cuando quieras.

                        </p>


                        <div className="saved-builds-header-line">

                            <span></span>

                            <small>

                                ARMA · GUARDA · RECUPERA

                            </small>

                        </div>

                    </header>


                    {/* =================================================
                        ESTADO VACÍO
                    ================================================= */}

                    {
                        savedBuilds.length === 0 && (

                            <section className="saved-builds-empty">

                                <div className="saved-builds-empty-glow"></div>


                                <div className="saved-builds-empty-icon">

                                    <span>
                                        ◈
                                    </span>

                                </div>


                                <div className="saved-builds-empty-content">

                                    <span className="saved-builds-empty-label">

                                        SIN CONFIGURACIONES

                                    </span>


                                    <h2>

                                        Tu espacio está esperando una PC

                                    </h2>


                                    <p>

                                        Arma tu primera configuración y
                                        guárdala para poder recuperarla
                                        cuando quieras.

                                    </p>


                                    <button
                                        type="button"
                                        className="saved-builds-create-button"
                                        onClick={() =>
                                            navigate("/builder")
                                        }
                                    >

                                        <span>
                                            ⚡
                                        </span>

                                        Armar mi PC

                                        <strong>
                                            →
                                        </strong>

                                    </button>

                                </div>

                            </section>

                        )
                    }


                    {/* =================================================
                        LISTA
                    ================================================= */}

                    {
                        savedBuilds.length > 0 && (

                            <section className="saved-builds-list">

                                {
                                    savedBuilds.map(
                                        (
                                            saved
                                        ) => {

                                            const build =
                                                saved.build || {};


                                            /* =============================================
                                               COMPONENTES
                                            ============================================= */

                                            const componentCount =
                                                getComponentCount(
                                                    build
                                                );


                                            /* =============================================
                                               PRECIO
                                            ============================================= */

                                            const summary =
                                                calculateBuildSummary(

                                                    build,

                                                    mainComponents,

                                                    optionalComponents

                                                );


                                            const total =
                                                summary.total;


                                            const completion =
                                                Math.round(
                                                    (componentCount / 8) * 100
                                                );


                                            return (

                                                <article

                                                    key={
                                                        saved.id
                                                    }

                                                    className="saved-build-card"

                                                >


                                                    {/* =================================
                                                        DECORACIÓN
                                                    ================================= */}

                                                    <div className="saved-build-card-glow"></div>


                                                    <div className="saved-build-card-line"></div>


                                                    {/* =================================
                                                        ICONO
                                                    ================================= */}

                                                    <div className="saved-build-card-icon">

                                                        <span>
                                                            PC
                                                        </span>

                                                    </div>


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

                                                            Configuración guardada
                                                            · ID #{saved.id}

                                                        </p>


                                                        {/* PROGRESO */}

                                                        <div className="saved-build-progress">

                                                            <div className="saved-build-progress-top">

                                                                <span>

                                                                    Componentes

                                                                </span>


                                                                <strong>

                                                                    {componentCount}/8

                                                                </strong>

                                                            </div>


                                                            <div className="saved-build-progress-bar">

                                                                <span
                                                                    style={{
                                                                        width: `${completion}%`
                                                                    }}
                                                                ></span>

                                                            </div>

                                                        </div>

                                                    </div>


                                                    {/* =================================
                                                        PRECIO
                                                    ================================= */}

                                                    <div className="saved-build-card-price">

                                                        <span>

                                                            PRECIO ESTIMADO

                                                        </span>


                                                        <strong>

                                                            S/{" "}

                                                            {
                                                                total.toFixed(2)
                                                            }

                                                        </strong>


                                                        <small>

                                                            configuración completa

                                                        </small>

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

                                                            <span>
                                                                ⚡
                                                            </span>

                                                            Cargar

                                                            <strong>
                                                                →
                                                            </strong>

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

                                                            ×

                                                        </button>

                                                    </div>

                                                </article>

                                            );

                                        }
                                    )
                                }

                            </section>

                        )
                    }

                </div>

            </main>

            <Footer />

        </div>

    );

}


export default SavedBuilds;