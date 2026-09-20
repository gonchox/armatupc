import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { preloadImage } from "./utils/imagePreloader";


// =====================================================
// PRELOAD — IMÁGENES PRINCIPALES
// =====================================================

preloadImage(
  "/images/hero-pc-1.webp"
);

preloadImage(
  "/images/pcBuilder.webp"
);

preloadImage(
  "/images/avatar-2.webp"
);

preloadImage(
  "/images/avatar-1.webp"
);


// =====================================================
// APP
// =====================================================

createRoot(
  document.getElementById('root')
).render(

  <StrictMode>
    <App />
  </StrictMode>

);