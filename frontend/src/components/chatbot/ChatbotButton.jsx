import "../../styles/chatbot/Chatbot.css";

function ChatbotButton({ onClick, isOpen }) {
    return (
        <button
            className={`chatbot-button ${isOpen ? "chatbot-button-open" : ""}`}
            onClick={onClick}
            aria-label={isOpen ? "Cerrar asistente" : "Abrir asistente"}
        >
            {isOpen ? "×" : "✦"}
        </button>
    );
}

export default ChatbotButton;