import React, { useContext } from "react";
import { FavoritosContext } from "../context/FavoritosContext";
import ProductCard from "../components/ProductCard";

const Favoritos = () => {
  const { favoritos } = useContext(FavoritosContext);

  return (
    <main className="page-container">
      <h1 className="page-title">⭐ Mis Favoritos</h1>
      {favoritos.length === 0 ? (
        <p>No tienes productos favoritos aún.</p>
      ) : (
        <section className="products-grid">
          {favoritos.map((producto) => (
            <ProductCard key={producto.id} {...producto} />
          ))}
        </section>
      )}
    </main>
  );
};

export default Favoritos;
