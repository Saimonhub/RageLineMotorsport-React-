// ✅ src/context/UsuarioContext.jsx

import React, { createContext, useState, useEffect } from "react";

export const UsuarioContext = createContext();

export const UsuarioProvider = ({ children }) => {
  // 🧠 Estado del usuario actual
  const [usuario, setUsuario] = useState(() => {
    const usuarioGuardado = localStorage.getItem("usuarioActual");
    return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  });

  // 💾 Persistencia en localStorage
  useEffect(() => {
    if (usuario) {
      localStorage.setItem("usuarioActual", JSON.stringify(usuario));
    } else {
      localStorage.removeItem("usuarioActual");
    }
  }, [usuario]);

  // 🧾 Registrar usuario con rol asignado manualmente desde el formulario
  const registrarUsuario = (nuevoUsuario) => {
    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    localStorage.setItem("usuarios", JSON.stringify([...usuariosGuardados, nuevoUsuario]));
  };

  // 🔐 Iniciar sesión
  const iniciarSesion = (email, password) => {
    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuarioEncontrado = usuariosGuardados.find(
      (u) => u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
      setUsuario({
        email: usuarioEncontrado.email,
        rol: usuarioEncontrado.rol, // ✅ rol correcto
      });
      return true;
    }
    return false;
  };

  // 🚪 Cerrar sesión
  const cerrarSesion = () => {
    setUsuario(null);
  };

  return (
    <UsuarioContext.Provider value={{ usuario, registrarUsuario, iniciarSesion, cerrarSesion }}>
      {children}
    </UsuarioContext.Provider>
  );
};
