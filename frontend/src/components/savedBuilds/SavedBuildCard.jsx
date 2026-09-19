import {
    calculateBuildSummary
} from "../../utils/builder/buildCalculations";

import {
    mainComponents,
    optionalComponents
} from "../../config/builderComponents";

import {
    formatBuildDate
} from "../../utils/builder/formatBuildDate";

import SavedBuildComponents
    from "./SavedBuildComponents";


// =========================================================
// SAVED BUILD CARD
// =========================================================

function SavedBuildCard({
    saved,
    index,
    onLoad,
    onDelete,
    onViewComponents
}) {

    const build =
        saved.build || {};


    // =====================================================
    // COMPONENTES
    // =====================================================

    const componentCount =
        Object.values(build)
            .filter(
                (product) =>
                    product !== null &&
                    product !== undefined
            )
            .length;


    // =====================================================
    // PRECIO
    // =====================================================

    const summary =
        calculateBuildSummary(
            build,
            mainComponents,
            optionalComponents
        );


    const total =
        summary.total;


    // =====================================================
    // COMPLETADO
    // =====================================================

    const completion =
        Math.min(
            100,
            Math.round(
                (componentCount / 8) * 100
            )
        );


    // =====================================================
    // FECHA
    // =====================================================

    const savedDate =
        formatBuildDate(
            saved.updatedAt ||
            saved.createdAt
        );


    return (

        <article className="saved-build-card">


            {/* =================================================
                DECORACIÓN
            ================================================= */}

            <div className="saved-build-card-glow"></div>

            <div className="saved-build-card-line"></div>


            {/* =================================================
                NUMERO
            ================================================= */}

            <div className="saved-build-card-number">

                {String(index + 1).padStart(2, "0")}

            </div>


            {/* =================================================
                INFORMACIÓN
            ================================================= */}

            <div className="saved-build-card-info">

                <span className="saved-build-card-label">
                    CONFIGURACIÓN
                </span>


                <h2>
                    {saved.name}
                </h2>


                {/* =================================================
                    ID
                ================================================= */}

                <p className="saved-build-card-id">

                    ID #{saved.id}

                </p>


                {/* =================================================
                    FECHA
                ================================================= */}

                {
                    savedDate && (

                        <p className="saved-build-card-date">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >

                                <rect
                                    x="3"
                                    y="4"
                                    width="18"
                                    height="18"
                                    rx="2"
                                    ry="2"
                                />

                                <line
                                    x1="16"
                                    y1="2"
                                    x2="16"
                                    y2="6"
                                />

                                <line
                                    x1="8"
                                    y1="2"
                                    x2="8"
                                    y2="6"
                                />

                                <line
                                    x1="3"
                                    y1="10"
                                    x2="21"
                                    y2="10"
                                />

                            </svg>

                            Guardada el{" "}

                            {savedDate}

                        </p>

                    )
                }


                {/* =================================================
                    PROGRESO
                ================================================= */}

                <div className="saved-build-progress">

                    <div className="saved-build-progress-top">

                        <span>
                            {componentCount}/8 componentes
                        </span>

                        <strong>
                            {completion}%
                        </strong>

                    </div>


                    <div className="saved-build-progress-bar">

                        <span
                            style={{
                                width:
                                    `${completion}%`
                            }}
                        />

                    </div>

                </div>

            </div>


            {/* =================================================
                COMPONENTES
            ================================================= */}

            <SavedBuildComponents
                build={build}
                onViewComponents={() =>
                    onViewComponents?.(saved)
                }
            />


            {/* =================================================
                PRECIO
            ================================================= */}

            <div className="saved-build-card-price">

                <span>
                    PRECIO ESTIMADO
                </span>

                <strong>
                    S/ {total.toFixed(2)}
                </strong>

                <small>
                    configuración completa
                </small>

            </div>


            {/* =================================================
                ACCIONES
            ================================================= */}

            <div className="saved-build-card-actions">


                {/* =================================================
                    CARGAR
                ================================================= */}

                <button
                    type="button"
                    className="saved-build-load-button"
                    onClick={() =>
                        onLoad(saved)
                    }
                >

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <path d="M12 3v12" />

                        <path d="m17 8-5-5-5 5" />

                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />

                    </svg>

                    Cargar

                    <strong>
                        →
                    </strong>

                </button>


                {/* =================================================
                    ELIMINAR
                ================================================= */}

                <button
                    type="button"
                    className="saved-build-delete-button"
                    onClick={() =>
                        onDelete(saved)
                    }
                    aria-label={
                        `Eliminar ${saved.name}`
                    }
                    title="Eliminar configuración"
                >

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <path d="M18 6 6 18" />

                        <path d="m6 6 12 12" />

                    </svg>

                </button>

            </div>

        </article>

    );

}


export default SavedBuildCard;