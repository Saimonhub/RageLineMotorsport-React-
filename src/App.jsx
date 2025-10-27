import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Nosotros from "./pages/nosotros";
import Blogs from "./pages/Blogs";
import Contacto from "./pages/Contacto";
import DetalleProducto from "./pages/DetalleProducto";
import Carrito from "./pages/Carrito"; // 👈

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/detalleProducto/:id" element={<DetalleProducto />} />
        <Route path="/carrito" element={<Carrito />} /> {/* 👈 */}
      </Routes>
    </Router>
  );
}
