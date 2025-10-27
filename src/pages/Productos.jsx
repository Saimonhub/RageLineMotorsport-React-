import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import { productos } from "../data/productosBase"; // Asegúrate de usar la ruta correcta
import "../css/style.css";

const Productos = () => {
  const [categoriaActiva, setCategoriaActiva] = useState("todos");

  // Crear lista de categorías únicas
  const categorias = ["todos", ...new Set(productos.map(p => p.categoria))];

  // Filtrar productos
  const productosFiltrados =
    categoriaActiva === "todos"
      ? productos
      : productos.filter(p => p.categoria === categoriaActiva);

  return (
    <main className="productos-container">
      <h1 className="section-title">Productos</h1>

      {/* 🔽 Menú desplegable */}
      <div className="filtro-dropdown">
        <label htmlFor="categoria-select">Filtrar por:</label>
        <select
          id="categoria-select"
          value={categoriaActiva}
          onChange={(e) => setCategoriaActiva(e.target.value)}
        >
          {categorias.map((cat, index) => (
            <option key={index} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Grilla de productos */}
      <div className="products-grid">
        {productosFiltrados.map((producto) => (
          <ProductCard
            key={producto.id}
            id={producto.id}
            imagen={producto.imagen}
            nombre={producto.nombre}
            descripcion={producto.descripcion}
            precio={producto.precio}
          />
        ))}
      </div>
    </main>
  );
};

export default Productos;
