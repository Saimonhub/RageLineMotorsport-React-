import React, { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { productos } from "../data/productosBase";
import { CarritoContext } from "../context/CarritoContext";

const DetalleProducto = () => {
  const { id } = useParams();
  const { agregarAlCarrito } = useContext(CarritoContext);

  const producto = productos.find((p) => p.id === parseInt(id));

  if (!producto) {
    return (
      <main className="page-container">
        <h2 className="page-title">Producto no encontrado</h2>
        <Link to="/productos" className="btn-volver">
          🔙 Volver a Productos
        </Link>
      </main>
    );
  }

  return (
    <main className="detalle-producto">
      <div className="imagen-container">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>

      <div className="info-container">
        <h1>{producto.nombre}</h1>
        <p className="descripcion">{producto.descripcion}</p>
        <p className="precio">{producto.precio}</p>
        <button
          className="btn-agregar"
          onClick={() => agregarAlCarrito(producto)}
        >
          🛒 Agregar al carrito
        </button>
        <Link to="/productos" className="volver">
          🔙 Volver a Productos
        </Link>
      </div>
    </main>
  );
};

export default DetalleProducto;
