import React from "react";

const Blogs = () => {
  return (
    <main className="page-container">
      <h1 className="page-title">Blogs & Noticias</h1>

      <section className="blog-intro">
        <p>
          Bienvenido a la sección de noticias y artículos de <strong>RageLine MotorSport</strong>.
          Aquí encontrarás lanzamientos, análisis de productos, novedades del motorsport real y del mundo del simracing.
        </p>
      </section>

      <section className="blog-grid">
        <article className="blog-card">
          <h3>Próximamente...</h3>
          <p>
            Muy pronto publicaremos contenido exclusivo para los miembros de la Escudería RageLine.
            Mantente atento y activa las notificaciones para no perderte nada.
          </p>
        </article>
      </section>
    </main>
  );
};

export default Blogs;
