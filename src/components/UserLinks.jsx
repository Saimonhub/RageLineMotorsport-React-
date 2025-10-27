import React from "react";
import { Link } from "react-router-dom";

const UserLinks = () => {
  return (
    <div className="user-links">
      <Link to="/login">Iniciar sesión</Link> | <Link to="/registro">Registrar usuario</Link>
    </div>
  );
};

export default UserLinks;
