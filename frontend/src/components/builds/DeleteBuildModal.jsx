function DeleteBuildModal({
    savedBuild,
    onCancel,
    onConfirm
}) {
    if (!savedBuild) {
        return null;
    }

    return (
        <div
            className="delete-build-modal-overlay"
            onClick={onCancel}
        >
            <div
                className="delete-build-modal"
                onClick={(event) =>
                    event.stopPropagation()
                }
            >

                {/* ICONO */}

                <div className="delete-build-modal-icon">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="25"
                        height="25"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M19 6v14H5V6" />
                        <path d="M10 11v5" />
                        <path d="M14 11v5" />
                    </svg>
                </div>


                {/* CONTENIDO */}

                <div className="delete-build-modal-content">

                    <h3>
                        Eliminar configuración
                    </h3>

                    <p>
                        ¿Estás seguro de que quieres
                        eliminar esta configuración?
                    </p>

                    <p className="delete-build-modal-description">
                        Se eliminará{" "}
                        <strong>
                            "{savedBuild.name}"
                        </strong>{" "}
                        de tus configuraciones guardadas.
                    </p>

                </div>


                {/* ACCIONES */}

                <div className="delete-build-modal-actions">

                    <button
                        type="button"
                        className="delete-build-modal-cancel"
                        onClick={onCancel}
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        className="delete-build-modal-confirm"
                        onClick={onConfirm}
                    >
                        Eliminar
                    </button>

                </div>

            </div>
        </div>
    );
}

export default DeleteBuildModal;