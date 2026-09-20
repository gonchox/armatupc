import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ChatMessage({ message, sender }) {
    const isBot = sender === "bot";

    return (
        <div className={`chat-message-row ${isBot ? "bot" : "user"}`}>

            {isBot && (
                <div className="chatbot-avatar">
                    <img
                        src="/images/avatar-1.webp"
                        alt="Xira"
                        className="chat-message-avatar"
                    />
                </div>
            )}

            <div
                className={`chat-message ${isBot ? "bot-message" : "user-message"}`}
            >
                {isBot ? (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {message}
                    </ReactMarkdown>
                ) : (
                    message
                )}
            </div>

        </div>
    );
}

export default ChatMessage;