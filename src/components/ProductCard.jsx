import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritosContext } from "../context/FavoritosContext";

const ProductCard = ({ id, imagen, nombre, descripcion, precio }) => {
  const { favoritos, toggleFavorito } = useContext(FavoritosContext);
  const esFavorito = favoritos.some((p) => p.id === id);

  return (
    <div className="product-card">
      <Link to={`/producto/${id}`}>
        <img src={imagen} alt={nombre} />
        <h3>{nombre}</h3>
      </Link>
      <p>{descripcion}</p>
      <p className="price">{precio}</p>

      <button className="btn-agregar" onClick={() => toggleFavorito({ id, imagen, nombre, descripcion, precio })}>
        {esFavorito ? "⭐ Quitar de Favoritos" : "☆ Agregar a Favoritos"}
      </button>
    </div>
  );
};

export default ProductCard;
