import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductComparison from "./pages/ProductComparison";
import Builder from "./pages/Builder";
import ProductSelector from "./pages/ProductSelector";
import SavedBuilds from "./pages/SavedBuilds";

import ChatbotButton from "./components/chatbot/ChatbotButton";
import ChatbotWindow from "./components/chatbot/ChatbotWindow";

function App() {
  const [chatbotOpen, setChatbotOpen] = useState(false);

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

  const [chatbotMessages, setChatbotMessages] =
    useState(initialMessages);

  const [conversationId, setConversationId] = useState(null);

  const handleNewConversation = () => {
    setChatbotMessages(initialMessages);
    setConversationId(null);
  };

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/productos"
          element={<Products />}
        />

        <Route
          path="/comparacion/:slug"
          element={<ProductComparison />}
        />

        <Route
          path="/builder"
          element={<Builder />}
        />

        <Route
          path="/configuraciones"
          element={<SavedBuilds />}
        />

        <Route
          path="/builder/seleccionar/:type"
          element={<ProductSelector />}
        />

      </Routes>

      {/* Chatbot */}
      {chatbotOpen && (
        <ChatbotWindow
          onClose={() => setChatbotOpen(false)}
          messages={chatbotMessages}
          setMessages={setChatbotMessages}
          conversationId={conversationId}
          setConversationId={setConversationId}
          onNewConversation={handleNewConversation}
        />
      )}

      <ChatbotButton
        isOpen={chatbotOpen}
        onClick={() => setChatbotOpen((prev) => !prev)}
      />

    </BrowserRouter>
  );
}

export default App;