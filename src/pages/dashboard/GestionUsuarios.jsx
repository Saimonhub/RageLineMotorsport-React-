import React, { useEffect, useState } from "react";
import {
  getUsuarios,
  deleteUsuario,
  toggleRol,
  toggleActivo,
} from "../../data/usuarioService";
import "../../css/style.css";
import { FaUserShield, FaUser, FaTrash, FaLock, FaUnlock } from "react-icons/fa";

const GestionUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    setUsuarios(getUsuarios());
  }, []);

  const handleDelete = (email) => {
    if (window.confirm("¿Seguro que deseas eliminar este usuario?")) {
      const nuevaLista = deleteUsuario(email);
      setUsuarios(nuevaLista);
    }
  };

  const handleToggleRol = (email) => {
    const nuevaLista = toggleRol(email);
    setUsuarios(nuevaLista);
  };

  const handleToggleActivo = (email) => {
    const nuevaLista = toggleActivo(email);
    setUsuarios(nuevaLista);
  };

  return (
    <div className="page-container">
      <h2 className="section-title">👥 Gestión de Usuarios</h2>

      {usuarios.length === 0 ? (
        <p className="panel-empty">No hay usuarios registrados.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u, index) => (
              <tr key={index}>
                <td>{u.email}</td>
                <td>
                  <span className={u.rol === "admin" ? "rol-admin" : "rol-cliente"}>
                    {u.rol === "admin" ? <FaUserShield /> : <FaUser />} {u.rol}
                  </span>
                </td>
                <td>
                  {u.activo ? (
                    <span className="estado-activo">Activo</span>
                  ) : (
                    <span className="estado-bloqueado">Bloqueado</span>
                  )}
                </td>
                <td className="table-actions">
                  <button
                    onClick={() => handleToggleRol(u.email)}
                    className="btn-action btn-role"
                    title="Cambiar rol"
                  >
                    Cambiar Rol
                  </button>

                  <button
                    onClick={() => handleToggleActivo(u.email)}
                    className="btn-action btn-block"
                    title={u.activo ? "Bloquear usuario" : "Activar usuario"}
                  >
                    {u.activo ? <FaLock /> : <FaUnlock />}
                    {u.activo ? " Bloquear" : " Activar"}
                  </button>

                  <button
                    onClick={() => handleDelete(u.email)}
                    className="btn-action btn-delete"
                    title="Eliminar usuario"
                  >
                    <FaTrash /> Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default GestionUsuarios;
