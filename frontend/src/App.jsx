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