import { useEffect, useRef, useState } from "react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

function ChatbotWindow({ onClose }) {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: "bot",
            message:
                "¡Hola! 👋 Soy el asistente de ArmaTuPC. Puedo ayudarte a encontrar los componentes ideales para tu PC según tu presupuesto y necesidades.",
        },
        {
            id: 2,
            sender: "bot",
            message: "¿Qué estás buscando?",
        },
    ]);

    const [isTyping, setIsTyping] = useState(false);

    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, isTyping]);

    const handleSendMessage = (message) => {
        const userMessage = {
            id: Date.now(),
            sender: "user",
            message,
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsTyping(true);

        setTimeout(() => {
            const botResponse = {
                id: Date.now() + 1,
                sender: "bot",
                message: getBotResponse(message),
            };

            setMessages((prev) => [...prev, botResponse]);
            setIsTyping(false);
        }, 800);
    };

    const getBotResponse = (message) => {
        const text = message.toLowerCase();

        if (
            text.includes("gaming") ||
            text.includes("jugar") ||
            text.includes("juegos")
        ) {
            return "¡Genial! 🎮 Puedo ayudarte a armar una PC para gaming. ¿Cuál es tu presupuesto aproximado?";
        }

        if (
            text.includes("trabajo") ||
            text.includes("oficina") ||
            text.includes("trabajar")
        ) {
            return "Perfecto 💼. ¿Qué tipo de trabajo realizarás? Por ejemplo, oficina, programación, diseño, edición o arquitectura.";
        }

        if (
            text.includes("programación") ||
            text.includes("programar") ||
            text.includes("desarrollo")
        ) {
            return "¡Perfecto! 💻 Para programación podemos buscar una configuración equilibrada. ¿Cuál es tu presupuesto aproximado?";
        }

        if (
            text.includes("diseño") ||
            text.includes("edición") ||
            text.includes("render")
        ) {
            return "¡Excelente! 🎨 Para diseño y edición necesitaremos considerar especialmente el procesador, memoria RAM y tarjeta gráfica. ¿Cuál es tu presupuesto?";
        }

        if (
            text.includes("pc") ||
            text.includes("computadora") ||
            text.includes("armar") ||
            text.includes("configuración")
        ) {
            return "¡Perfecto! 🖥️ Te ayudaré a encontrar una configuración adecuada. ¿Para qué utilizarás principalmente tu PC?";
        }

        return "Entiendo 👍. Cuéntame un poco más sobre lo que necesitas y te ayudaré a encontrar la configuración adecuada.";
    };

    const handleQuickOption = (option) => {
        handleSendMessage(option);
    };

    return (
        <div className="chatbot-window">

            {/* HEADER */}
            <div className="chatbot-header">

                <div className="chatbot-header-info">

                    <div className="chatbot-header-avatar">
                        A
                    </div>

                    <div>
                        <h3>Asistente ArmaTuPC</h3>

                        <span className="chatbot-online">
                            <span className="chatbot-status-dot"></span>
                            En línea
                        </span>
                    </div>

                </div>

                <button
                    className="chatbot-close"
                    onClick={onClose}
                    aria-label="Cerrar chatbot"
                >
                    ×
                </button>

            </div>


            {/* MENSAJES */}
            <div className="chatbot-messages">

                {messages.map((message) => (
                    <ChatMessage
                        key={message.id}
                        sender={message.sender}
                        message={message.message}
                    />
                ))}


                {/* OPCIONES RÁPIDAS */}
                {messages.length === 2 && !isTyping && (
                    <div className="chatbot-quick-options">

                        <button
                            onClick={() => handleQuickOption("Quiero armar una PC gaming")}
                        >
                            🎮 PC Gaming
                        </button>

                        <button
                            onClick={() => handleQuickOption("Quiero una PC para trabajo")}
                        >
                            💼 Trabajo
                        </button>

                        <button
                            onClick={() => handleQuickOption("Quiero una PC para programación")}
                        >
                            💻 Programación
                        </button>

                        <button
                            onClick={() => handleQuickOption("Quiero una PC para diseño y edición")}
                        >
                            🎨 Diseño / Edición
                        </button>

                    </div>
                )}


                {/* TYPING */}
                {isTyping && (
                    <div className="chat-message-row bot">

                        <div className="chatbot-avatar">
                            A
                        </div>

                        <div className="chat-typing">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                    </div>
                )}

                <div ref={messagesEndRef} />

            </div>


            {/* INPUT */}
            <ChatInput onSend={handleSendMessage} />

        </div>
    );
}

export default ChatbotWindow;