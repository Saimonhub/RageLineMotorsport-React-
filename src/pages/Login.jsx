import React, { useState, useContext, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { UsuarioContext } from "../context/UsuarioContext";
import "../css/style.css";

const Login = () => {
  const { iniciarSesion } = useContext(UsuarioContext);
  const navigate = useNavigate();
  const location = useLocation(); // 📍 Para recibir mensajes desde RutaProtegida

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [mensaje, setMensaje] = useState("");

  // 📩 Si llega un mensaje desde RutaProtegida, lo mostramos al cargar
  useEffect(() => {
    if (location.state?.mensaje) {
      setMensaje(location.state.mensaje);
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuarioEncontrado = usuariosGuardados.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (!usuarioEncontrado) {
      setMensaje("❌ Credenciales incorrectas. Intenta nuevamente.");
      return;
    }

    // ✅ Guardar correctamente email y role en el Contexto
    iniciarSesion(usuarioEncontrado.email, usuarioEncontrado.password);

    // 🚀 Redirigir según el rol
    if (usuarioEncontrado.rol === "admin") {
      navigate("/dashboard-admin");
    } else {
      navigate("/dashboard-cliente");
    }
  };

  return (
    <main className="auth-container">
      <div className="auth-box">
        <h1 className="auth-title">Iniciar Sesión</h1>

        {/* 🔔 Mensaje dinámico */}
        {mensaje && <p className="auth-message">{mensaje}</p>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="ejemplo@correo.com"
            onChange={handleChange}
            required
          />

          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            placeholder="Tu contraseña"
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-auth">🔐 Ingresar</button>
        </form>

        <p className="auth-link">
          ¿No tienes cuenta? <Link to="/registro">Registrarse</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
