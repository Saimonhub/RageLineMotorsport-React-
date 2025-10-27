import React, { useEffect, useState } from "react";
import "../../css/style.css";

const EstadisticasAdmin = () => {
  const [ordenes, setOrdenes] = useState([]);
  const [estadisticas, setEstadisticas] = useState({
    totalVentas: 0,
    cantidadOrdenes: 0,
    productoMasVendido: null,
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("ordenes") || "[]");
    setOrdenes(data);
    calcularEstadisticas(data);
  }, []);

  const calcularEstadisticas = (ordenes) => {
    if (ordenes.length === 0) return;

    // Total de ventas
    const totalVentas = ordenes.reduce((acc, o) => acc + (o.total || 0), 0);

    // Producto más vendido
    const conteoProductos = {};

    ordenes.forEach((o) => {
      o.items?.forEach((item) => {
        if (!conteoProductos[item.nombre]) {
          conteoProductos[item.nombre] = item.cantidad;
        } else {
          conteoProductos[item.nombre] += item.cantidad;
        }
      });
    });

    const productoMasVendido = Object.entries(conteoProductos).sort(
      (a, b) => b[1] - a[1]
    )[0];

    setEstadisticas({
      totalVentas,
      cantidadOrdenes: ordenes.length,
      productoMasVendido: productoMasVendido ? productoMasVendido[0] : "N/A",
    });
  };

  return (
    <div className="panel-racing">
      <h1 className="panel-header">📈 Estadísticas del Sitio</h1>
      {ordenes.length === 0 ? (
        <p className="panel-empty">No hay datos de ventas aún.</p>
      ) : (
        <>
          <section className="dashboard-cards">
            <div className="dashboard-card">
              <h3>Total de Ventas</h3>
              <p>${estadisticas.totalVentas.toLocaleString("es-CL")}</p>
            </div>
            <div className="dashboard-card">
              <h3>Cantidad de Órdenes</h3>
              <p>{estadisticas.cantidadOrdenes}</p>
            </div>
            <div className="dashboard-card">
              <h3>Producto Más Vendido</h3>
              <p>{estadisticas.productoMasVendido}</p>
            </div>
          </section>

          <h2 className="section-title" style={{ marginTop: "40px" }}>
            🧾 Últimas Órdenes
          </h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID Orden</th>
                <th>Usuario</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {ordenes
                .slice()
                .reverse()
                .map((o, index) => (
                  <tr key={index}>
                    <td>{o.id}</td>
                    <td>{o.usuario}</td>
                    <td>{new Date(o.fecha).toLocaleString()}</td>
                    <td>${o.total.toLocaleString("es-CL")}</td>
                    <td>{o.estado}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default EstadisticasAdmin;
