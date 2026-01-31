import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./pages/Home";
import "./pages/Home.css";
import { CartProvider } from "./contexts/CartContext";
import "./styles/theme.css";
import "./styles/global.css";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CartProvider>
    <Home />
    </CartProvider>
  </React.StrictMode>
);

