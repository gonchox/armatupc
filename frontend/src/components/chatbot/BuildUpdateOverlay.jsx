import "../../styles/chatbot/BuildUpdateOverlay.css";

function BuildUpdateOverlay({ isVisible }) {
    if (!isVisible) {
        return null;
    }

    return (
        <div className="build-update-overlay">
            <div className="build-update-card">

                <div className="build-update-icon">
                    ✨
                </div>

                <div className="build-update-spinner" />

                <h3>
                    Agregando configuración
                </h3>

                <p>
                    Estamos preparando los componentes
                    recomendados por el asistente.
                </p>

            </div>
        </div>
    );
}

export default BuildUpdateOverlay;