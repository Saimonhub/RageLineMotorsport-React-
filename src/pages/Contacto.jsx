import React from "react";

const Contacto = () => {
  return (
    <main className="page-container contacto-container">
      <h1 className="page-title">Contáctanos</h1>

      <p className="contacto-intro">
        ¿Tienes dudas, comentarios o deseas formar parte de la Escudería RageLine?
        Completa el formulario que estará disponible pronto, o contáctanos a través de
        nuestras redes oficiales.
      </p>

      <div className="contacto-grid">
        <div className="contact-info">
          <h2>Información de contacto</h2>
          <p><strong>Email:</strong> soporte@rageline.cl</p>
          <p><strong>Teléfono:</strong> +56 9 1234 5678</p>
          <p><strong>Ubicación:</strong> Santiago, Chile</p>
        </div>

        <div className="contact-form">
          <h2>Formulario</h2>
          <p>🛠 Próximamente podrás escribirnos directamente desde aquí.</p>
        </div>
      </div>
    </main>
  );
};

export default Contacto;
