import React from "react";
import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";
import { productos } from "../data/productosBase";
import "../css/style.css";

const Home = () => {
  return (
    <main className="home-container">
      {/* ❌ Eliminamos <UserLinks /> porque Header ya maneja esto */}
      <Banner />

      <section className="products-section">
        <h2 className="section-title">Nuestros Productos Destacados</h2>
        <div className="products-grid">
          {productos.map((producto) => (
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
      </section>
    </main>
  );
};

export default Home;
