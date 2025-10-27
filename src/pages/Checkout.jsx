// src/pages/Checkout.jsx
import React, { useContext, useMemo, useState, useEffect } from "react";
import { CarritoContext } from "../context/CarritoContext";
import { UsuarioContext } from "../context/UsuarioContext";
import { useNavigate } from "react-router-dom";
import "../css/style.css";

function CLPaNumero(precioStr) {
  return Number(precioStr.replace(/\./g, "").replace("$", "")) || 0;
}

const Checkout = () => {
  const { carrito, vaciarCarrito } = useContext(CarritoContext);
  const { usuario } = useContext(UsuarioContext);
  const navigate = useNavigate();

  const subtotal = useMemo(
    () => carrito.reduce((acc, p) => acc + CLPaNumero(p.precio) * (p.cantidad || 1), 0),
    [carrito]
  );
  const envio = subtotal > 0 ? 4990 : 0;
  const total = subtotal + envio;

  const [form, setForm] = useState({
    nombre: "",
    apellidos: "",
    correo: "",
    calle: "",
    depto: "",
    region: "",
    comuna: "",
    notas: "",
  });

  useEffect(() => {
    if (!usuario) {
      navigate("/login");
    } else {
      setForm((prev) => ({ ...prev, correo: usuario.email }));
      if (carrito.length === 0) navigate("/carrito");
    }
  }, [usuario, carrito, navigate]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const pagar = (e) => {
    e.preventDefault();

    if (!form.nombre || !form.apellidos || !form.calle || !form.region || !form.comuna) {
      alert("⚠️ Por favor completa los campos obligatorios.");
      return;
    }

    const nuevaOrden = {
      id: "ORD-" + Date.now(),
      usuario: usuario.email,
      fecha: new Date().toISOString(),
      total,
      estado: "pagado",
      items: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        cantidad: item.cantidad,
        precio: item.precio,
      })),
      envio: {
        nombre: form.nombre,
        apellidos: form.apellidos,
        correo: form.correo,
        calle: form.calle,
        depto: form.depto,
        region: form.region,
        comuna: form.comuna,
        notas: form.notas,
      },
    };

    // Guardar en historial global
    const ordenesGlobal = JSON.parse(localStorage.getItem("ordenes") || "[]");
    ordenesGlobal.push(nuevaOrden);
    localStorage.setItem("ordenes", JSON.stringify(ordenesGlobal));

    // Guardar historial por usuario
    const keyHistorial = `historialCompras:${usuario.email}`;
    const historialUsuario = JSON.parse(localStorage.getItem(keyHistorial) || "[]");
    historialUsuario.push(nuevaOrden);
    localStorage.setItem(keyHistorial, JSON.stringify(historialUsuario));

    vaciarCarrito();
    navigate(`/confirmacion?orden=${nuevaOrden.id}`);
  };

  return (
    <main className="checkout-page">
      <div className="progress-container">
        <div className="progress-step completed">🛒 Carrito</div>
        <div className="progress-step active">📦 Envío y Pago</div>
        <div className="progress-step">✅ Confirmación</div>
      </div>

      <div className="checkout-grid">
        {/* 🛍 Resumen del carrito */}
        <section className="checkout-cart">
          <h2>Carrito de compra</h2>
          <div className="checkout-lines">
            {carrito.map((item) => (
              <div key={item.id} className="checkout-line">
                <img src={item.imagen} alt={item.nombre} />
                <div className="line-info">
                  <strong>{item.nombre}</strong>
                  <span>Cant: {item.cantidad}</span>
                </div>
                <div className="line-total">
                  ${(CLPaNumero(item.precio) * item.cantidad).toLocaleString("es-CL")}
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-totals">
            <div><span>Subtotal:</span><strong>${subtotal.toLocaleString("es-CL")}</strong></div>
            <div><span>Envío:</span><strong>{envio === 0 ? "—" : `$${envio.toLocaleString("es-CL")}`}</strong></div>
            <div className="total"><span>Total:</span><strong>${total.toLocaleString("es-CL")}</strong></div>
          </div>
        </section>

        {/* ✏ Formulario */}
        <section className="checkout-form">
          <h2>Información de envío</h2>
          <form onSubmit={pagar} className="form-grid">
            <label>Nombre
              <input name="nombre" value={form.nombre} onChange={onChange} required />
            </label>
            <label>Apellidos
              <input name="apellidos" value={form.apellidos} onChange={onChange} required />
            </label>
            <label>Correo
              <input name="correo" type="email" value={form.correo} onChange={onChange} required />
            </label>
            <label>Calle
              <input name="calle" value={form.calle} onChange={onChange} required />
            </label>
            <label>Depto. (opcional)
              <input name="depto" value={form.depto} onChange={onChange} />
            </label>
            <label>Región
              <input name="region" value={form.region} onChange={onChange} required />
            </label>
            <label>Comuna
              <input name="comuna" value={form.comuna} onChange={onChange} required />
            </label>
            <label>Notas para entrega
              <textarea name="notas" value={form.notas} onChange={onChange} rows="3" />
            </label>

            <button className="btn-primary btn-lg" type="submit">
              Pagar ahora ${total.toLocaleString("es-CL")}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Checkout;
