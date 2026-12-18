
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { ProductProvider } from "./context/ProductContext";
import { OrderProvider } from "./context/OrderContext";

import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
    <ProductProvider>
      <OrderProvider>
      <CartProvider>
        <App />
      </CartProvider>
      </OrderProvider>
      </ProductProvider>
      </BrowserRouter>
  </React.StrictMode>
);
