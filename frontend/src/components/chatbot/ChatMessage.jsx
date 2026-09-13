function ChatMessage({ message, sender }) {
    const isBot = sender === "bot";

    return (
        <div className={`chat-message-row ${isBot ? "bot" : "user"}`}>

            {isBot && (
                <div className="chatbot-avatar">
                    A
                </div>
            )}

            <div
                className={`chat-message ${isBot ? "bot-message" : "user-message"
                    }`}
            >
                {message}
            </div>

        </div>
    );
}

export default ChatMessage;