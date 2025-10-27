import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";
import { UsuarioContext } from "../context/UsuarioContext";
import "../css/style.css";

const Header = () => {
  const { totalItems } = useContext(CarritoContext);
  const { usuario, cerrarSesion } = useContext(UsuarioContext);

  return (
    <header className="header-racing">
      <div className="header-top">
        {/* LOGO */}
        <Link to="/" className="logo-racing">
          <span className="logo-main">RageLine</span>
          <span className="logo-sub">MotorSport Store</span>
        </Link>

        {/* NAV LINKS */}
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/productos">Productos</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/contacto">Contacto</Link>
          <Link to="/nosotros">Nosotros</Link>

          {/* 🔐 Mostrar acceso a Dashboard si está logueado */}
          {usuario && usuario.rol === "cliente" && (
            <Link to="/dashboard-cliente">🏁 Mi Panel</Link>
          )}
          {usuario && usuario.rol === "admin" && (
            <Link to="/dashboard-admin">⚙️ Panel Admin</Link>
          )}
        </nav>

        {/* ICONOS DERECHA */}
        <div className="header-icons">
          {/* Carrito */}
          <Link to="/carrito" className="cart-icon">
            🛒
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>

          {/* Favoritos */}
          <Link to="/favoritos" className="cart-icon">
            ⭐
          </Link>

          {/* Usuario */}
          {usuario ? (
            <div className="usuario-logueado">
              <span className="saludo-usuario">
                🏁 Hola, <strong>{usuario.email}</strong>
              </span>
              <button className="btn-logout" onClick={cerrarSesion}>
                Cerrar sesión
              </button>
            </div>
          ) : (
            <div className="usuario-links">
              <Link to="/login">Iniciar sesión</Link>
              <span style={{ margin: "0 6px" }}>|</span>
              <Link to="/registro">Registrarse</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
