import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductComparison from "./pages/ProductComparison";
import Builder from "./pages/Builder";
import ProductSelector from "./pages/ProductSelector";

function App() {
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
          path="/builder/seleccionar/:type"
          element={<ProductSelector />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;