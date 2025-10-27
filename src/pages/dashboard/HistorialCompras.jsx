// src/pages/dashboard/HistorialCompras.jsx
import React, { useContext, useEffect, useState, useMemo } from "react";
import { UsuarioContext } from "../../context/UsuarioContext";
import { FaReceipt, FaCalendarAlt, FaMoneyBillWave, FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../../css/style.css";

function formatCLP(n) {
  try { return n.toLocaleString("es-CL"); } catch { return n; }
}
function formatFecha(iso) {
  const d = new Date(iso);
  return d.toLocaleString("es-CL", {
    year: "numeric", month: "long", day: "numeric",
    hour: "2-digit", minute: "2-digit"
  });
}

const EstadoBadge = ({ estado = "pagado" }) => {
  const map = {
    pagado:   { text: "Pagado",      cls: "badge badge-ok" },
    enviado:  { text: "Enviado",     cls: "badge badge-info" },
    entregado:{ text: "Entregado",   cls: "badge badge-done" },
    cancelado:{ text: "Cancelado",   cls: "badge badge-cancel" }
  };
  const cfg = map[estado] || map.pagado;
  return <span className={cfg.cls}>{cfg.text}</span>;
};

const HistorialCompras = () => {
  const { usuario } = useContext(UsuarioContext);
  const [historial, setHistorial] = useState([]);
  const [abiertos, setAbiertos] = useState({}); // para expandir/colapsar

  // Lee compras desde ambas claves posibles
  useEffect(() => {
    if (!usuario) return;
    const global = JSON.parse(localStorage.getItem("historialCompras") || "[]"); // formato antiguo
    const keyUser = `historialCompras:${usuario.email}`;
    const porUsuario = JSON.parse(localStorage.getItem(keyUser) || "[]");       // formato nuevo

    // Si el global tiene compras mezcladas, filtramos por email si existe la propiedad
    const filtradasGlobal = global.filter(o => !o.usuario || o.usuario === usuario.email);

    // Unimos (evitamos duplicados por id)
    const byId = new Map();
    [...filtradasGlobal, ...porUsuario].forEach(o => byId.set(o.id, o));
    const lista = Array.from(byId.values());

    // Orden más reciente primero
    lista.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    setHistorial(lista);
  }, [usuario]);

  const totalGastado = useMemo(
    () => historial.reduce((acc, o) => acc + (o.total || 0), 0),
    [historial]
  );

  const toggle = (id) => setAbiertos(prev => ({ ...prev, [id]: !prev[id] }));

  // Exporta un comprobante “liviano” en TXT (podemos cambiar a PDF más adelante)
  const descargarComprobante = (orden) => {
    const lineas = [
      `Comprobante de compra - RageLine MotorSport`,
      `N° de Orden: ${orden.id}`,
      `Fecha: ${formatFecha(orden.fecha)}`,
      `Cliente: ${orden.usuario || usuario?.email}`,
      `Estado: ${orden.estado || "pagado"}`,
      `Método de pago: ${orden.metodoPago || "tarjeta"}`,
      ``,
      `Ítems:`,
      ...(orden.items || []).map(
        it => `- ${it.nombre} x${it.cantidad}  $${formatCLP((Number(String(it.precio).replace(/\./g, "").replace("$",""))||0) * (it.cantidad||1))}`
      ),
      ``,
      `Total: $${formatCLP(orden.total || 0)}`
    ].join("\n");

    const blob = new Blob([lineas], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${orden.id}-comprobante.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="panel-racing">
      <div className="panel-header">
        <h1>🧾 Historial de Compras</h1>
        <p className="panel-subtitle">
          {historial.length > 0
            ? <>Has realizado <strong>{historial.length}</strong> compra(s). Total gastado: <strong>${formatCLP(totalGastado)}</strong>.</>
            : <>Aún no tienes compras registradas.</>}
        </p>
      </div>

      {historial.length === 0 ? (
        <div className="panel-empty">Tu garaje está vacío… ¡Acelera en la tienda y consigue tu primera compra! 🏎️</div>
      ) : (
        <div className="historial-grid">
          {historial.map((orden) => {
            const abierto = !!abiertos[orden.id];
            return (
              <article key={orden.id} className="historial-card">
                <header className="historial-header">
                  <FaReceipt className="historial-icon" />
                  <div>
                    <h3 style={{ marginBottom: 4 }}>
                      Compra <strong>#{orden.id}</strong> <EstadoBadge estado={orden.estado} />
                    </h3>
                    <p style={{ fontSize: ".92rem" }}>
                      <FaCalendarAlt /> <span style={{ marginLeft: 6 }}>{formatFecha(orden.fecha)}</span>
                    </p>
                    <p style={{ fontSize: ".92rem" }}>
                      <FaMoneyBillWave /> <span style={{ marginLeft: 6 }}>Total: <strong>${formatCLP(orden.total || 0)}</strong></span>
                    </p>
                  </div>
                </header>

                <button
                  className="btn-dashboard"
                  style={{ width: "100%" }}
                  onClick={() => toggle(orden.id)}
                >
                  {abierto ? <><FaChevronUp /> Ocultar Detalles</> : <><FaChevronDown /> Ver Detalles</>}
                </button>

                {abierto && (
                  <ul className="historial-items">
                    {(orden.items || []).map((it, idx) => {
                      const unit = Number(String(it.precio).replace(/\./g, "").replace("$","")) || 0;
                      const lineTotal = unit * (it.cantidad || 1);
                      return (
                        <li key={idx}>
                          <span className="item-nombre">{it.nombre}</span>
                          <span className="item-cantidad">x{it.cantidad}</span>
                          <span className="item-precio">${formatCLP(lineTotal)}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
                  <button className="btn-secondary" onClick={() => descargarComprobante(orden)}>
                    Descargar comprobante
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default HistorialCompras;
