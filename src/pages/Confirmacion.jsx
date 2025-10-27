import React from "react";
import { useLocation, Link } from "react-router-dom";
import "../css/style.css";

const Confirmacion = () => {
  const params = new URLSearchParams(useLocation().search);
  const ordenId = params.get("orden");

  return (
    <main className="checkout-confirm">
      <div className="confirm-box">
        <h1>✅ ¡Pago recibido!</h1>
        <p>Tu orden fue registrada correctamente.</p>
        {ordenId && <p className="order-id">ID de orden: <strong>{ordenId}</strong></p>}
        <div className="confirm-actions">
          <Link to="/productos" className="btn-link">Seguir comprando</Link>
          <Link to="/dashboard-cliente/historial" className="btn-link alt">Ver historial</Link>
        </div>
      </div>
    </main>
  );
};

export default Confirmacion;
