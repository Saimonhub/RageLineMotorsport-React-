import React from "react";
import ReactDOM from "react-dom/client";
import AppRoutes from "./routes/AppRoutes";
import { CarritoProvider } from "./context/CarritoContext";
import { UsuarioProvider } from "./context/UsuarioContext";
import { FavoritosProvider } from "./context/FavoritosContext";
import "./css/style.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <UsuarioProvider>
    <CarritoProvider>
      <FavoritosProvider>
        <AppRoutes />
      </FavoritosProvider>
    </CarritoProvider>
  </UsuarioProvider>
);
