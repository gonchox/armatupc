function LoadBuildModal({
    savedBuild,
    onCancel,
    onConfirm
}) {
    if (!savedBuild) {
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

                {/* =====================================================
                    ICONO
                ===================================================== */}

                <div className="replace-build-modal-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
                </div>


                {/* =====================================================
                    CONTENIDO
                ===================================================== */}

                <div className="replace-build-modal-content">

                    <h3>
                        Cargar configuración
                    </h3>

                    <p>
                        Ya tienes una configuración
                        actualmente en el Builder.
                    </p>

                    <p className="replace-build-modal-description">
                        Si cargas{" "}
                        <strong>
                            "{savedBuild.name}"
                        </strong>
                        , la configuración actual
                        será reemplazada.
                    </p>

                </div>


                {/* =====================================================
                    ACCIONES
                ===================================================== */}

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
                        Cargar configuración
                    </button>

                </div>

            </div>
        </div>
    );
}

export default LoadBuildModal;