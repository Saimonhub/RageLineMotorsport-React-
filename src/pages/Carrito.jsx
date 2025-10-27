// src/pages/Carrito.jsx
import React, { useContext, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CarritoContext } from "../context/CarritoContext";
import { UsuarioContext } from "../context/UsuarioContext";
import "../css/style.css";

function CLPaNumero(precioStr) {
  return Number(precioStr.replace(/\./g, "").replace("$", "")) || 0;
}

const Carrito = () => {
  const { carrito, agregarAlCarrito, decrementarCantidad, eliminarDelCarrito, vaciarCarrito } =
    useContext(CarritoContext);
  const { usuario } = useContext(UsuarioContext);
  const navigate = useNavigate();

  const subtotal = useMemo(
    () => carrito.reduce((acc, p) => acc + CLPaNumero(p.precio) * (p.cantidad || 1), 0),
    [carrito]
  );

  const envio = subtotal > 0 ? 2990 : 0;         
  const total = subtotal + envio;

  const irACheckout = () => {
    if (!usuario) {
      // si no hay sesión, redirige a login
      navigate("/login");
      return;
    }
    navigate("/checkout");
  };

  if (carrito.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-empty">
          <h2>Tu carrito está vacío</h2>
          <p>¿Listo para pisar el acelerador? Explora nuestros productos.</p>
          <Link className="btn-primary" to="/productos">Ver productos</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-grid">
        {/* LISTA (izquierda) */}
        <section className="cart-list">
          {carrito.map((item) => (
            <article key={item.id} className="cart-card">
              <img src={item.imagen} alt={item.nombre} className="cart-card__img" />
              <div className="cart-card__info">
                <h3 className="cart-card__title">{item.nombre}</h3>
                <p className="cart-card__price">{item.precio}</p>

                <div className="cart-card__controls">
                  <button
                    className="btn-qty"
                    onClick={() => decrementarCantidad(item.id)}
                    aria-label="disminuir cantidad"
                  >
                    −
                  </button>
                  <span className="qty">x{item.cantidad}</span>
                  <button
                    className="btn-qty"
                    onClick={() => agregarAlCarrito(item)}
                    aria-label="aumentar cantidad"
                  >
                    +
                  </button>

                  <button
                    className="btn-link btn-remove"
                    onClick={() => eliminarDelCarrito(item.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>

              <div className="cart-card__total">
                ${(CLPaNumero(item.precio) * item.cantidad).toLocaleString("es-CL")}
              </div>
            </article>
          ))}

          <div className="cart-actions">
            <button className="btn-secondary" onClick={vaciarCarrito}>Vaciar carrito</button>
            <Link className="btn-link" to="/productos">Seguir comprando</Link>
          </div>
        </section>

        {/* RESUMEN (derecha) */}
        <aside className="cart-summary">
          <h3>Resumen de compra</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>${subtotal.toLocaleString("es-CL")}</strong>
          </div>
          <div className="summary-row">
            <span>Envío</span>
            <strong>{envio === 0 ? "—" : `$${envio.toLocaleString("es-CL")}`}</strong>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <strong>${total.toLocaleString("es-CL")}</strong>
          </div>

          <button className="btn-primary btn-lg" onClick={irACheckout}>
            Finalizar compra
          </button>
          {!usuario && (
            <p className="summary-tip">
              Debes iniciar sesión para completar el pago.
            </p>
          )}
        </aside>
      </div>
    </main>
  );
};

export default Carrito;
