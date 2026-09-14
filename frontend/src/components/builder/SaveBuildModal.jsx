import {
    useState
} from "react";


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


    return (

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
                    ICONO
                ================================================= */}

                <div className="save-build-modal-icon">

                    💾

                </div>


                {/* =================================================
                    HEADER
                ================================================= */}

                <div
                    className="save-build-modal-header"
                >

                    <div>

                        <span className="save-build-modal-label">

                            GUARDAR PC

                        </span>


                        <h2>

                            Guardar configuración

                        </h2>


                        <p>

                            Guarda esta configuración para
                            poder recuperarla más adelante.

                        </p>

                    </div>


                    <button

                        type="button"

                        className="save-build-modal-close"

                        onClick={
                            onClose
                        }

                        aria-label="Cerrar"

                    >

                        ×

                    </button>

                </div>


                {/* =================================================
                    FORMULARIO
                ================================================= */}

                <form

                    onSubmit={
                        handleSubmit
                    }

                >

                    <div className="save-build-field">

                        <label
                            htmlFor="build-name"
                        >

                            Nombre de tu PC

                        </label>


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


                        <span className="save-build-input-hint">

                            Máximo 60 caracteres

                        </span>

                    </div>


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

                            <span>

                                💾

                            </span>


                            Guardar PC

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}


export default SaveBuildModal;