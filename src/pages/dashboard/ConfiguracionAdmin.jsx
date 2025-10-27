import React, { useState, useEffect } from "react";
import "../../css/style.css";

const KEY_CONFIG = "configuracion_sitio";

const ConfiguracionAdmin = () => {
  const [config, setConfig] = useState({
    nombreSitio: "RageLine MotorSport Store",
    correoContacto: "contacto@rageline.com",
    costoEnvio: 4990,
    modoMantenimiento: false,
  });

  // Cargar configuración
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(KEY_CONFIG));
    if (data) setConfig(data);
  }, []);

  // Guardar configuración
  const guardarConfig = () => {
    localStorage.setItem(KEY_CONFIG, JSON.stringify(config));
    alert("✅ Configuración guardada exitosamente");
  };

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfig({
      ...config,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div className="panel-racing">
      <h1 className="panel-header">⚙️ Configuración del Sistema</h1>
      <div className="config-form">
        <label>
          Nombre del sitio:
          <input
            type="text"
            name="nombreSitio"
            value={config.nombreSitio}
            onChange={onChange}
          />
        </label>

        <label>
          Correo de contacto:
          <input
            type="email"
            name="correoContacto"
            value={config.correoContacto}
            onChange={onChange}
          />
        </label>

        <label>
          Costo de envío (CLP):
          <input
            type="number"
            name="costoEnvio"
            value={config.costoEnvio}
            onChange={onChange}
          />
        </label>

        <label className="checkbox-config">
          <input
            type="checkbox"
            name="modoMantenimiento"
            checked={config.modoMantenimiento}
            onChange={onChange}
          />
          Activar modo mantenimiento (bloquea acceso a clientes)
        </label>

        <button onClick={guardarConfig} className="btn-dashboard">
          💾 Guardar Configuración
        </button>
      </div>
    </div>
  );
};

export default ConfiguracionAdmin;
