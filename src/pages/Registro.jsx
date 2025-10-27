import React, { useState, useContext } from "react";
import { UsuarioContext } from "../context/UsuarioContext";
import { useNavigate, Link } from "react-router-dom";
import "../css/style.css";

const Registro = () => {
  const { registrarUsuario } = useContext(UsuarioContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmarPassword: "",
    rol: "cliente", // Valor por defecto
  });

  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password || !formData.confirmarPassword) {
      setMensaje(" Todos los campos son obligatorios.");
      return;
    }

    if (formData.password !== formData.confirmarPassword) {
      setMensaje(" Las contraseñas no coinciden.");
      return;
    }

    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    const existe = usuariosGuardados.find((u) => u.email === formData.email);

    if (existe) {
      setMensaje(" Este correo ya está registrado.");
      return;
    }

    registrarUsuario({
      email: formData.email,
      password: formData.password,
      rol: formData.rol,
    });

    setMensaje(" ✅ Cuenta creada con éxito. Redirigiendo...");
    setTimeout(() => navigate("/login"), 1500);
  };

  return (
    <main className="auth-container">
      <div className="auth-box">
        <h1 className="auth-title">Crear Cuenta</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="ejemplo@correo.com"
            onChange={handleChange}
            className="input-racing"
          />

          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            placeholder="Tu contraseña"
            onChange={handleChange}
            className="input-racing"
          />

          <label>Confirmar Contraseña</label>
          <input
            type="password"
            name="confirmarPassword"
            placeholder="Repite contraseña"
            onChange={handleChange}
            className="input-racing"
          />

          <label>Rol del Usuario</label>
          <div className="select-wrapper">
            <select
              name="rol"
              value={formData.rol}
              onChange={handleChange}
              className="select-racing"
            >
              <option value="cliente">Cliente</option>
              <option value="admin">Administrador</option>
            </select>
          </div>

          <button type="submit" className="btn-auth">🚀 Registrarme</button>
        </form>

        {mensaje && <p className="auth-message">{mensaje}</p>}

        <p className="auth-link">
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </div>
    </main>
  );
};

export default Registro;
