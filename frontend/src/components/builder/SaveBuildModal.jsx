// =========================================================
// SAVE BUILD MODAL
// =========================================================

import {
    useState
} from "react";


function SaveBuildModal({
    onClose,
    onSave
}) {

    const [
        name,
        setName
    ] = useState("");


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

                <div
                    className="save-build-modal-header"
                >

                    <h2>

                        Guardar configuración

                    </h2>


                    <button

                        type="button"

                        className="save-build-modal-close"

                        onClick={
                            onClose
                        }

                    >

                        ×

                    </button>

                </div>


                <form
                    onSubmit={
                        handleSubmit
                    }
                >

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

                        maxLength={60}

                    />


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

                            Guardar

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}


export default SaveBuildModal;