import React from "react";
import { Link } from "react-router-dom";
import logoBanner from "../assets/LogoRageLine.png";

const Banner = () => {
  return (
    <section className="main-banner">
      <div className="banner-text">
        <h1>RageLine MotorSport Store</h1>
        <p>
          En la búsqueda de la excelencia, la velocidad es solo el primer paso.
          Nuestros productos están diseñados para aquellos que no se conforman
          con ser rápidos, sino que aspiran a ser los mejores. Nuestras
          soluciones tecnológicas no solo optimizan tu rendimiento y agilizan
          tus procesos, sino que también te proporcionan la precisión, fiabilidad
          y ventaja estratégica necesarias para sobresalir en un mercado competitivo.
          Con una integración impecable y una interfaz intuitiva, te liberarás de
          las limitaciones técnicas para concentrarte en lo que realmente importa:
          dominar tu campo. Eleva tu potencial y transforma tu velocidad en maestría.
          Con nosotros, no solo serás rápido, serás uno de los mejores.
        </p>
        <Link to="/productos">
          <button>Ver productos</button>
        </Link>
      </div>

      <div className="banner-image">
        <img src={logoBanner} alt="RageLine Banner" />
      </div>
    </section>
  );
};

export default Banner;
