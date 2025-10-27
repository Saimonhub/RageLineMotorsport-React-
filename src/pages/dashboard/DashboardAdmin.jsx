import React, { useContext } from "react";
import { UsuarioContext } from "../../context/UsuarioContext";
import { useNavigate, Outlet } from "react-router-dom";
import { FaChartLine, FaCogs, FaUsersCog, FaTools, FaPowerOff } from "react-icons/fa";
import "../../css/style.css";

const DashboardAdmin = () => {
  const { usuario, cerrarSesion } = useContext(UsuarioContext);
  const navigate = useNavigate();

  const irA = (ruta) => {
    navigate(`/dashboard-admin/${ruta}`);
  };

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <h2 className="sidebar-title">Administrador</h2>
        <p className="sidebar-user">👤 {usuario?.email}</p>

        <nav className="sidebar-nav">
          <button className="sidebar-link" onClick={() => irA("estadisticas")}>
            <FaChartLine /> Estadísticas
          </button>
          <button className="sidebar-link" onClick={() => irA("productos")}>
            <FaTools /> Gestión de Productos
          </button>
          <button className="sidebar-link" onClick={() => irA("usuarios")}>
            <FaUsersCog /> Usuarios
          </button>
          <button className="sidebar-link" onClick={() => irA("configuracion")}>
            <FaCogs /> Configuración
          </button>
        </nav>

        <button className="sidebar-logout" onClick={cerrarSesion}>
          <FaPowerOff /> Cerrar Sesión
        </button>
      </aside>

      {/* CONTENIDO DEL PANEL */}
      <main className="dashboard-content">
        <h1 className="dashboard-header">Panel de Administrador</h1>
        <Outlet /> 
        {/* Aquí se mostrará la sección seleccionada */}
      </main>
    </div>
  );
};

export default DashboardAdmin;
