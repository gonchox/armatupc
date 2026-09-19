import {
    useState
} from "react";

import {
    createPortal
} from "react-dom";

import "../../styles/builder/SaveBuildModal.css";


// =========================================================
// SAVE BUILD MODAL
// =========================================================

function SaveBuildModal({
    onClose,
    onSave
}) {

    const [
        name,
        setName
    ] = useState("");


    // =====================================================
    // ENVIAR
    // =====================================================

    const handleSubmit =
        (
            event
        ) => {

            event.preventDefault();


            const trimmedName =
                name.trim();


            if (
                !trimmedName
            ) {

                return;

            }


            onSave(
                trimmedName
            );

        };


    // =====================================================
    // MODAL
    // =====================================================

    const modal = (

        <div
            className="save-build-modal-overlay"

            onClick={
                onClose
            }
        >

            <div

                className="save-build-modal"

                onClick={
                    (event) =>
                        event.stopPropagation()
                }

            >

                {/* =================================================
                    DECORACIÓN SUPERIOR DERECHA
                ================================================= */}

                <div
                    className="save-build-modal-decoration"
                >

                    <div
                        className="save-build-modal-decoration-shape"
                    />

                    <div
                        className="save-build-modal-decoration-bookmark"
                    >

                        <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >

                            <path
                                d="
                                    M6 3.75
                                    C6 3.06 6.56 2.5 7.25 2.5
                                    H16.75
                                    C17.44 2.5 18 3.06 18 3.75
                                    V21
                                    L12 17.2
                                    L6 21
                                    V3.75Z
                                "
                            />

                        </svg>

                    </div>

                </div>


                {/* =================================================
                    ICONO PRINCIPAL
                ================================================= */}

                <div
                    className="save-build-modal-icon"
                >

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <path
                            d="M5 4.5A2.5 2.5 0 0 1 7.5 2h7.879L19 5.621V19.5A2.5 2.5 0 0 1 16.5 22h-9A2.5 2.5 0 0 1 5 19.5z"
                        />

                        <path
                            d="M9 2v5h6V2"
                        />

                        <path
                            d="M9 14h6"
                        />

                        <path
                            d="M9 18h6"
                        />

                    </svg>

                </div>


                {/* =================================================
                    CERRAR
                ================================================= */}

                <button
                    type="button"

                    className="save-build-modal-close"

                    onClick={
                        onClose
                    }

                    aria-label="Cerrar"
                >

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >

                        <path
                            d="M18 6 6 18"
                        />

                        <path
                            d="m6 6 12 12"
                        />

                    </svg>

                </button>


                {/* =================================================
                    HEADER
                ================================================= */}

                <div
                    className="save-build-modal-header"
                >

                    <span
                        className="save-build-modal-label"
                    >

                        GUARDAR CONFIGURACIÓN

                    </span>


                    <h2>

                        Guardar Configuración

                    </h2>


                    <p>

                        Guarda esta configuración para poder
                        recuperarla más adelante y seguir editándola
                        cuando quieras.

                    </p>

                </div>


                {/* =================================================
                    FORMULARIO
                ================================================= */}

                <form
                    onSubmit={
                        handleSubmit
                    }
                >

                    <div
                        className="save-build-field"
                    >

                        <label
                            htmlFor="build-name"
                        >

                            Nombre de la configuración

                        </label>


                        {/* =========================================
                            INPUT
                        ========================================= */}

                        <div
                            className="save-build-input-wrapper"
                        >

                            <div
                                className="save-build-input-icon"
                            >

                                <svg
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
                                        height="14"
                                        rx="2"
                                    />

                                    <path
                                        d="M8 21h8"
                                    />

                                    <path
                                        d="M12 18v3"
                                    />

                                </svg>

                            </div>


                            <input
                                id="build-name"

                                type="text"

                                value={
                                    name
                                }

                                onChange={
                                    (
                                        event
                                    ) =>
                                        setName(
                                            event.target.value
                                        )
                                }

                                placeholder="Ej. Mi PC Gaming"

                                autoFocus

                                maxLength={
                                    60
                                }
                            />


                            <span
                                className="save-build-character-count"
                            >

                                {name.length}/60

                            </span>

                        </div>

                    </div>


                    {/* =================================================
                        SEPARADOR
                    ================================================= */}

                    <div
                        className="save-build-modal-divider"
                    />


                    {/* =================================================
                        ACCIONES
                    ================================================= */}

                    <div
                        className="save-build-modal-actions"
                    >

                        <button
                            type="button"

                            className="save-build-cancel-button"

                            onClick={
                                onClose
                            }
                        >

                            Cancelar

                        </button>


                        <button
                            type="submit"

                            className="save-build-confirm-button"

                            disabled={
                                !name.trim()
                            }
                        >

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >

                                <path
                                    d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"
                                />

                                <path
                                    d="M17 21v-8H7v8"
                                />

                                <path
                                    d="M7 3v5h8"
                                />

                            </svg>


                            Guardar Configuración

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );


    // =====================================================
    // PORTAL
    // =====================================================

    return createPortal(
        modal,
        document.body
    );

}


export default SaveBuildModal;