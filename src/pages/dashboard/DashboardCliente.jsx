import React, { useContext } from "react";
import { UsuarioContext } from "../../context/UsuarioContext";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUserEdit, FaPowerOff, FaHistory } from "react-icons/fa";
import "../../css/style.css";

const DashboardCliente = () => {
  const { usuario, cerrarSesion } = useContext(UsuarioContext);

  return (
    <main className="dashboard-container">
      {/* ============ SIDEBAR ============ */}
      <aside className="dashboard-sidebar">
        <h2 className="sidebar-title">🏁 PILOTO</h2>
        <p className="sidebar-user">{usuario?.email}</p>

        <nav className="sidebar-nav">
          <Link to="/dashboard-cliente" className="sidebar-link">🏠 Panel Principal</Link>
          <Link to="/dashboard-cliente/historial" className="sidebar-link"><FaHistory /> Historial de Compras</Link>
          <Link to="/favoritos" className="sidebar-link"><FaHeart /> Mis Favoritos</Link>
          <Link to="/perfil" className="sidebar-link"><FaUserEdit /> Mi Perfil</Link>
        </nav>

        <button className="sidebar-logout" onClick={cerrarSesion}>
          <FaPowerOff /> Cerrar Sesión
        </button>
      </aside>

      {/* ============ CONTENIDO PRINCIPAL ============ */}
      <section className="dashboard-content">
        <header className="dashboard-header">
          <h1>🚀 Bienvenido de vuelta, <span>{usuario?.email}</span></h1>
          <p>Tu centro de control como piloto RageLine MotorSport</p>
        </header>

        <div className="dashboard-cards">
          <div className="panel-card">
            <FaShoppingCart className="dashboard-icon" />
            <h3>Mis Compras</h3>
            <p>Consulta tus adquisiciones</p>
            <Link to="/dashboard-cliente/historial" className="card-link">Ver historial ➜</Link>
          </div>

          <div className="panel-card">
            <FaHeart className="dashboard-icon" />
            <h3>Favoritos</h3>
            <p>Productos que guardaste</p>
            <Link to="/favoritos" className="card-link">Ver favoritos ➜</Link>
          </div>

          <div className="panel-card">
            <FaUserEdit className="dashboard-icon" />
            <h3>Mi Perfil</h3>
            <p>Actualiza tu información</p>
            <Link to="/perfil" className="card-link">Editar perfil ➜</Link>
          </div>

          <div className="panel-card">
            <FaHistory className="dashboard-icon" />
            <h3>Historial</h3>
            <p>Compras realizadas</p>
            <Link to="/dashboard-cliente/historial" className="card-link">Ver historial ➜</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default DashboardCliente;
