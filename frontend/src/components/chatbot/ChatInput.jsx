import { useState } from "react";

function ChatInput({ onSend }) {
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedMessage = message.trim();

        if (!trimmedMessage) {
            return;
        }

        onSend(trimmedMessage);
        setMessage("");
    };

    return (
        <form className="chat-input-container" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Escribe un mensaje..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit" disabled={!message.trim()}>
                ➤
            </button>
        </form>
    );
}

export default ChatInput;