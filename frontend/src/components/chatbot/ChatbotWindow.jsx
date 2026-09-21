import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import ReplaceBuildModal from "./ReplaceBuildModal";
import BuildUpdateOverlay from "./BuildUpdateOverlay";
import BuildAddedToast from "./BuildAddedToast";

import {
    saveBuild,
    getSavedBuild,
} from "../../utils/builder/buildStorage";


function ChatbotWindow({
    onClose,
    messages,
    setMessages,
    conversationId,
    setConversationId,
    onNewConversation,
}) {

    const [isTyping, setIsTyping] =
        useState(false);


    const [showReplaceModal, setShowReplaceModal] =
        useState(false);


    const [pendingBuild, setPendingBuild] =
        useState(null);


    const [isUpdatingBuild, setIsUpdatingBuild] =
        useState(false);


    const [showBuildAddedToast, setShowBuildAddedToast] =
        useState(false);


    const messagesEndRef =
        useRef(null);


    const navigate =
        useNavigate();


    // =========================================================
    // SCROLL AUTOMÁTICO
    // =========================================================

    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });

    }, [messages, isTyping]);


    // =========================================================
    // ENVIAR MENSAJE
    // =========================================================

    const handleSendMessage = async (
        message
    ) => {

        const userMessage = {

            id:
                Date.now(),

            sender:
                "user",

            message,

        };


        setMessages((prev) => [

            ...prev,

            userMessage,

        ]);


        setIsTyping(true);


        try {

            const response =
                await fetch(
                    "http://localhost:8080/api/ai/chat",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({

                            conversationId:
                                conversationId,

                            message:
                                message,

                        }),

                    }
                );


            if (!response.ok) {

                throw new Error(
                    `Error del servidor: ${response.status}`
                );

            }


            const data =
                await response.json();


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

                id:
                    Date.now() + 1,

                sender:
                    "bot",

                message:
                    data.message ||
                    "No pude obtener una respuesta del asistente.",

                recommendedBuild:
                    data.recommendedBuild ||
                    null,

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

                id:
                    Date.now() + 1,

                sender:
                    "bot",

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

    const handleAddToBuilder = (
        recommendedBuild
    ) => {

        if (!recommendedBuild) {

            console.warn(
                "No existe un build recomendado para agregar."
            );

            return;
        }


        // =====================================================
        // OBTENER BUILD ACTUAL
        // =====================================================

        const currentBuild =
            getSavedBuild();


        // =====================================================
        // VERIFICAR SI YA EXISTEN COMPONENTES
        // =====================================================

        const hasExistingBuild =
            currentBuild &&
            typeof currentBuild === "object" &&
            Object.values(
                currentBuild
            ).some((value) => {

                // -------------------------------------------------
                // Arrays
                // -------------------------------------------------

                if (Array.isArray(value)) {

                    return value.length > 0;

                }


                // -------------------------------------------------
                // Componentes individuales
                // -------------------------------------------------

                if (
                    value &&
                    typeof value === "object"
                ) {

                    return true;

                }


                // -------------------------------------------------
                // Valores simples
                // -------------------------------------------------

                return (
                    value !== null &&
                    value !== undefined &&
                    value !== ""
                );

            });


        // =====================================================
        // SI EXISTE UN BUILD:
        // MOSTRAR MODAL PERSONALIZADO
        // =====================================================

        if (hasExistingBuild) {

            setPendingBuild(
                recommendedBuild
            );

            setShowReplaceModal(
                true
            );

            return;

        }


        // =====================================================
        // SI NO EXISTE BUILD:
        // MOSTRAR OVERLAY
        // =====================================================

        setIsUpdatingBuild(
            true
        );


        setTimeout(() => {

            saveBuild(
                recommendedBuild
            );


            setIsUpdatingBuild(
                false
            );


            setShowBuildAddedToast(
                true
            );


            // =================================================
            // MENSAJE DEL ASISTENTE
            // =================================================

            setMessages((prev) => [

                ...prev,

                {
                    id:
                        Date.now() + Math.random(),

                    sender:
                        "bot",

                    message:
                        "¡Listo! 🎉 He agregado la configuración a tu Builder para que puedas visualizarla."
                }

            ]);


        }, 800);

    };


    // =========================================================
    // CANCELAR REEMPLAZO
    // =========================================================

    const handleCancelReplace = () => {

        setShowReplaceModal(
            false
        );


        setPendingBuild(
            null
        );

    };


    // =========================================================
    // CONFIRMAR REEMPLAZO
    // =========================================================

    const handleConfirmReplace = () => {

        if (!pendingBuild) {

            return;

        }


        console.log(
            "Reemplazando build actual:",
            pendingBuild
        );


        // =====================================================
        // CERRAR MODAL
        // =====================================================

        setShowReplaceModal(
            false
        );


        // =====================================================
        // MOSTRAR OVERLAY
        // =====================================================

        setIsUpdatingBuild(
            true
        );


        // =====================================================
        // PROCESAR REEMPLAZO
        // =====================================================

        setTimeout(() => {

            saveBuild(
                pendingBuild
            );


            setPendingBuild(
                null
            );


            setIsUpdatingBuild(
                false
            );


            setShowBuildAddedToast(
                true
            );


            // =================================================
            // MENSAJE DEL ASISTENTE
            // =================================================

            setMessages((prev) => [

                ...prev,

                {
                    id:
                        Date.now() + Math.random(),

                    sender:
                        "bot",

                    message:
                        "¡Listo! 🔄 He reemplazado tu configuración anterior con la recomendada. Ahora puedes visualizarla en tu Builder."
                }

            ]);


        }, 800);

    };


    // =========================================================
    // OPCIONES RÁPIDAS
    // =========================================================

    const handleQuickOption = (
        option
    ) => {

        handleSendMessage(
            option
        );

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


    // =========================================================
    // RENDER
    // =========================================================

    return (

        <div className="chatbot-window">


            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <div className="chatbot-header">

                <div className="chatbot-header-info">

                    <div className="chatbot-header-avatar">
                        <img
                            src="/images/avatar-2.webp"
                            alt="Xira"
                            className="chatbot-avatar"
                        />
                    </div>


                    <div>

                        <h3>
                            Xira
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

                {messages.map(
                    (message) => (

                        <div
                            key={message.id}
                            className="chatbot-message-container"
                        >

                            <ChatMessage
                                sender={
                                    message.sender
                                }
                                message={
                                    message.message
                                }
                            />


                            {/* ================================= */}
                            {/* BUILD RECOMENDADO */}
                            {/* ================================= */}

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
                                            disabled={isUpdatingBuild}
                                        >
                                            Agregar al Builder →
                                        </button>

                                    </div>

                                )}

                        </div>

                    )
                )}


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
                            <img
                                src="/images/avatar-1.webp"
                                alt="Xira"
                                className="chatbot-avatar"
                            />
                        </div>


                        <div className="chat-typing">

                            <span></span>
                            <span></span>
                            <span></span>

                        </div>

                    </div>

                )}


                <div
                    ref={messagesEndRef}
                />

            </div>


            {/* ================================================= */}
            {/* INPUT */}
            {/* ================================================= */}

            <ChatInput
                onSend={
                    handleSendMessage
                }
            />


            {/* ================================================= */}
            {/* MODAL REEMPLAZAR BUILD */}
            {/* ================================================= */}

            <ReplaceBuildModal
                isOpen={
                    showReplaceModal
                }
                onCancel={
                    handleCancelReplace
                }
                onConfirm={
                    handleConfirmReplace
                }
            />


            {/* ================================================= */}
            {/* OVERLAY ACTUALIZANDO BUILD */}
            {/* ================================================= */}

            <BuildUpdateOverlay
                isVisible={
                    isUpdatingBuild
                }
            />


            {/* ================================================= */}
            {/* TOAST BUILD AGREGADO */}
            {/* ================================================= */}

            <BuildAddedToast
                isVisible={
                    showBuildAddedToast
                }
                onClose={() =>
                    setShowBuildAddedToast(false)
                }
            />


        </div>

    );

}


export default ChatbotWindow;