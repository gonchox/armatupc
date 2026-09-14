import "../../styles/chatbot/BuildAddedToast.css";

function BuildAddedToast({
    isVisible,
    onClose
}) {

    if (!isVisible) {
        return null;
    }


    return (
        <div
            className="build-added-toast"
            role="status"
            onClick={onClose}
        >

            <div className="build-added-toast-icon">
                ✓
            </div>

            <div className="build-added-toast-content">

                <strong>
                    Configuración agregada
                </strong>

                <span>
                    Tu configuración está lista en el Builder.
                </span>

            </div>

            <button
                type="button"
                className="build-added-toast-close"
                onClick={(event) => {
                    event.stopPropagation();
                    onClose();
                }}
                aria-label="Cerrar"
            >
                ×
            </button>

        </div>
    );
}

export default BuildAddedToast;