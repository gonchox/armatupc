import { useState } from "react";

const STORAGE_MESSAGES_KEY = "armatupc_chat_messages";
const STORAGE_CONVERSATION_KEY = "armatupc_chat_conversation_id";

const initialMessages = [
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
];

function getStoredMessages() {
    try {
        const savedMessages = localStorage.getItem(
            STORAGE_MESSAGES_KEY
        );

        if (savedMessages) {
            const parsedMessages = JSON.parse(savedMessages);

            if (
                Array.isArray(parsedMessages) &&
                parsedMessages.length > 0
            ) {
                return parsedMessages;
            }
        }
    } catch (error) {
        console.error(
            "Error recuperando mensajes del chatbot:",
            error
        );
    }

    return initialMessages;
}

function getStoredConversationId() {
    try {
        return localStorage.getItem(
            STORAGE_CONVERSATION_KEY
        );
    } catch (error) {
        console.error(
            "Error recuperando conversationId:",
            error
        );

        return null;
    }
}

function useChatbotPersistence() {
    const [chatbotMessages, setChatbotMessages] = useState(
        getStoredMessages
    );

    const [conversationId, setConversationId] = useState(
        getStoredConversationId
    );

    // =========================================================
    // MENSAJES
    // =========================================================

    const updateChatbotMessages = (messages) => {
        setChatbotMessages((previousMessages) => {
            const newMessages =
                typeof messages === "function"
                    ? messages(previousMessages)
                    : messages;

            try {
                localStorage.setItem(
                    STORAGE_MESSAGES_KEY,
                    JSON.stringify(newMessages)
                );
            } catch (error) {
                console.error(
                    "Error guardando mensajes del chatbot:",
                    error
                );
            }

            return newMessages;
        });
    };

    // =========================================================
    // CONVERSATION ID
    // =========================================================

    const updateConversationId = (newConversationId) => {
        setConversationId(newConversationId);

        try {
            if (newConversationId) {
                localStorage.setItem(
                    STORAGE_CONVERSATION_KEY,
                    newConversationId
                );
            } else {
                localStorage.removeItem(
                    STORAGE_CONVERSATION_KEY
                );
            }
        } catch (error) {
            console.error(
                "Error guardando conversationId:",
                error
            );
        }
    };

    // =========================================================
    // NUEVA CONVERSACIÓN
    // =========================================================

    const handleNewConversation = () => {
        setChatbotMessages(initialMessages);
        setConversationId(null);

        try {
            localStorage.removeItem(
                STORAGE_MESSAGES_KEY
            );

            localStorage.removeItem(
                STORAGE_CONVERSATION_KEY
            );
        } catch (error) {
            console.error(
                "Error limpiando conversación del chatbot:",
                error
            );
        }
    };

    return {
        chatbotMessages,
        setChatbotMessages: updateChatbotMessages,

        conversationId,
        setConversationId: updateConversationId,

        handleNewConversation,
    };
}

export default useChatbotPersistence;