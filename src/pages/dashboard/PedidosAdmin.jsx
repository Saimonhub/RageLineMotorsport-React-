import React, { useEffect, useState } from "react";
import "../../css/style.css";

const PedidosAdmin = () => {
  const [ordenes, setOrdenes] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("ordenes") || "[]");
    setOrdenes(data);
  }, []);

  return (
    <div className="panel-racing">
      <h1 className="panel-header">🧾 Órdenes de Compra</h1>
      {ordenes.length === 0 ? (
        <p>No hay órdenes registradas.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID Orden</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {ordenes.map((orden, index) => (
              <tr key={index}>
                <td>{orden.id}</td>
                <td>{orden.usuario}</td>
                <td>{new Date(orden.fecha).toLocaleString("es-CL")}</td>
                <td>${orden.total.toLocaleString("es-CL")}</td>
                <td>
                  <span className={orden.estado === "pagado" ? "estado-activo" : "estado-bloqueado"}>
                    {orden.estado}
                  </span>
                </td>
                <td>
                  <button className="btn-small">Ver Detalles</button>
                  <button className="btn-warning btn-small">Cambiar Estado</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PedidosAdmin;
