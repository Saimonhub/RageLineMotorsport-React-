// ✅ src/routes/RutaProtegida.jsx

import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { UsuarioContext } from "../context/UsuarioContext";

const RutaProtegida = ({ children, rolRequerido }) => {
  const { usuario } = useContext(UsuarioContext);
  const location = useLocation();

  // 🛑 Usuario no autenticado
  if (!usuario) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ mensaje: "Debes iniciar sesión para acceder", from: location }}
      />
    );
  }

  // 🚫 Usuario autenticado pero sin rol necesario
  if (rolRequerido && usuario.rol !== rolRequerido) {
    return (
      <Navigate
        to="/"
        replace
        state={{ mensaje: "No tienes permiso para acceder a esta sección" }}
      />
    );
  }

  // ✅ Usuario autorizado
  return children;
};

export default RutaProtegida;
