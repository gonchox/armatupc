import "./../../styles/chatbot/ReplaceBuildModal.css";

function ReplaceBuildModal({
    isOpen,
    onCancel,
    onConfirm,
}) {

    if (!isOpen) {
        return null;
    }


    return (
        <div
            className="replace-build-modal-overlay"
            onClick={onCancel}
        >

            <div
                className="replace-build-modal"
                onClick={(event) =>
                    event.stopPropagation()
                }
            >

                {/* ICONO */}

                <div className="replace-build-modal-icon">
                    ⚠️
                </div>


                {/* CONTENIDO */}

                <div className="replace-build-modal-content">

                    <h3>
                        Reemplazar configuración
                    </h3>

                    <p>
                        Ya tienes una configuración
                        en tu Builder.
                    </p>

                    <p className="replace-build-modal-description">
                        Si continúas, tu configuración
                        actual será reemplazada por
                        la recomendada por el asistente.
                    </p>

                </div>


                {/* ACCIONES */}

                <div className="replace-build-modal-actions">

                    <button
                        type="button"
                        className="replace-build-modal-cancel"
                        onClick={onCancel}
                    >
                        Cancelar
                    </button>


                    <button
                        type="button"
                        className="replace-build-modal-confirm"
                        onClick={onConfirm}
                    >
                        Reemplazar
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ReplaceBuildModal;