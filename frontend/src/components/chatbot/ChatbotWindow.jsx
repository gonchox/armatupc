import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

import { saveBuild } from "../../utils/builder/buildStorage";

function ChatbotWindow({
    onClose,
    messages,
    setMessages,
    conversationId,
    setConversationId,
    onNewConversation,
}) {
    const [isTyping, setIsTyping] = useState(false);

    const messagesEndRef = useRef(null);

    const navigate = useNavigate();

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages, isTyping]);

    const handleSendMessage = async (message) => {
        const userMessage = {
            id: Date.now(),
            sender: "user",
            message,
        };

        setMessages((prev) => [...prev, userMessage]);
        setIsTyping(true);

        try {
            const response = await fetch(
                "http://localhost:8080/api/ai/chat",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        conversationId: conversationId,
                        message: message,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Error del servidor: ${response.status}`
                );
            }

            const data = await response.json();

            console.log(
                "Respuesta del backend:",
                data
            );

            if (data.conversationId) {
                setConversationId(
                    data.conversationId
                );
            }

            const botResponse = {
                id: Date.now() + 1,
                sender: "bot",
                message:
                    data.message ||
                    "No pude obtener una respuesta del asistente.",

                // Guardamos la recomendación estructurada
                recommendedBuild:
                    data.recommendedBuild || null,
            };

            setMessages((prev) => [
                ...prev,
                botResponse,
            ]);

        } catch (error) {
            console.error(
                "Error al comunicarse con ArmaTuPC:",
                error
            );

            const errorMessage = {
                id: Date.now() + 1,
                sender: "bot",
                message:
                    "Lo siento 😔, ocurrió un problema al conectarme con el asistente. Inténtalo nuevamente.",
            };

            setMessages((prev) => [
                ...prev,
                errorMessage,
            ]);

        } finally {
            setIsTyping(false);
        }
    };

    // =========================================================
    // AGREGAR RECOMENDACIÓN AL BUILDER
    // =========================================================

    const handleAddToBuilder = (recommendedBuild) => {

        if (!recommendedBuild) {
            console.warn(
                "No existe un build recomendado para agregar."
            );

            return;
        }

        console.log(
            "Agregando build recomendado al Builder:",
            recommendedBuild
        );

        // Guardamos la configuración recomendada
        saveBuild(recommendedBuild);

        // Cerramos el chatbot
        onClose();

        // Vamos al Builder
        navigate("/builder");
    };


    // =========================================================
    // OPCIONES RÁPIDAS
    // =========================================================

    const handleQuickOption = (option) => {
        handleSendMessage(option);
    };


    // =========================================================
    // NUEVA CONVERSACIÓN
    // =========================================================

    const handleNewChat = () => {

        if (isTyping) {
            return;
        }

        onNewConversation();
    };


    return (
        <div className="chatbot-window">

            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <div className="chatbot-header">

                <div className="chatbot-header-info">

                    <div className="chatbot-header-avatar">
                        A
                    </div>

                    <div>

                        <h3>
                            Asistente ArmaTuPC
                        </h3>

                        <span className="chatbot-online">

                            <span className="chatbot-status-dot"></span>

                            En línea

                        </span>

                    </div>

                </div>


                <div className="chatbot-header-actions">

                    <button
                        className="chatbot-new-chat"
                        onClick={handleNewChat}
                        disabled={isTyping}
                        aria-label="Nueva conversación"
                        title="Nueva conversación"
                    >
                        ↻
                    </button>


                    <button
                        className="chatbot-close"
                        onClick={onClose}
                        aria-label="Cerrar chatbot"
                    >
                        ×
                    </button>

                </div>

            </div>


            {/* ================================================= */}
            {/* MENSAJES */}
            {/* ================================================= */}

            <div className="chatbot-messages">

                {messages.map((message) => (

                    <div
                        key={message.id}
                        className="chatbot-message-container"
                    >

                        <ChatMessage
                            sender={message.sender}
                            message={message.message}
                        />


                        {/* ================================================= */}
                        {/* BUILD RECOMENDADO */}
                        {/* ================================================= */}

                        {message.sender === "bot" &&
                            message.recommendedBuild && (

                                <div className="chatbot-build-action">

                                    <button
                                        type="button"
                                        className="chatbot-add-builder-button"
                                        onClick={() =>
                                            handleAddToBuilder(
                                                message.recommendedBuild
                                            )
                                        }
                                    >
                                        Agregar al Builder →
                                    </button>

                                </div>

                            )}

                    </div>

                ))}


                {/* ================================================= */}
                {/* OPCIONES RÁPIDAS */}
                {/* ================================================= */}

                {!isTyping &&
                    messages.length <= 2 && (

                        <div className="chatbot-quick-options">

                            <button
                                type="button"
                                onClick={() =>
                                    handleQuickOption(
                                        "Quiero armar una PC"
                                    )
                                }
                            >
                                💻 Armar una PC
                            </button>


                            <button
                                type="button"
                                onClick={() =>
                                    handleQuickOption(
                                        "Quiero buscar un componente"
                                    )
                                }
                            >
                                🔎 Buscar un componente
                            </button>


                            <button
                                type="button"
                                onClick={() =>
                                    handleQuickOption(
                                        "Quiero consultar la compatibilidad de unos componentes"
                                    )
                                }
                            >
                                🔧 Consultar compatibilidad
                            </button>

                        </div>

                    )}


                {/* ================================================= */}
                {/* TYPING */}
                {/* ================================================= */}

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


            {/* ================================================= */}
            {/* INPUT */}
            {/* ================================================= */}

            <ChatInput
                onSend={handleSendMessage}
            />

        </div>
    );
}

export default ChatbotWindow;