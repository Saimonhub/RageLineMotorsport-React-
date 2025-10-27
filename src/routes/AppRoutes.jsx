import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Productos from "../pages/Productos";
import Carrito from "../pages/Carrito";
import Contacto from "../pages/Contacto";
import Nosotros from "../pages/nosotros";
import Blogs from "../pages/Blogs";
import Registro from "../pages/Registro";
import Login from "../pages/Login";
import Favoritos from "../pages/Favoritos";
import DetalleProducto from "../pages/DetalleProducto";
import DashboardCliente from "../pages/dashboard/DashboardCliente";
import DashboardAdmin from "../pages/dashboard/DashboardAdmin";
import HistorialCompras from "../pages/dashboard/HistorialCompras";
import Checkout from "../pages/Checkout";
import Confirmacion from "../pages/Confirmacion";
import RutaProtegida from "./RutaProtegida";
import Header from "../components/header";
import Footer from "../components/Footer";

import EstadisticasAdmin from "../pages/dashboard/EstadisticasAdmin.jsx";
import GestionProductos from "../pages/dashboard/GestionProductos.jsx";
import GestionUsuarios from "../pages/dashboard/GestionUsuarios.jsx";
import ConfiguracionAdmin from "../pages/dashboard/ConfiguracionAdmin.jsx";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* 🌐 Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/confirmacion" element={<Confirmacion />} />

        {/* 👤 CLIENTE */}
        <Route
          path="/dashboard-cliente"
          element={
            <RutaProtegida rolRequerido="cliente">
              <DashboardCliente />
            </RutaProtegida>
          }
        />
        <Route
          path="/dashboard-cliente/historial"
          element={
            <RutaProtegida rolRequerido="cliente">
              <HistorialCompras />
            </RutaProtegida>
          }
        />

        {/* 🛠 ADMINISTRADOR con subrutas internas */}
        <Route
          path="/dashboard-admin"
          element={
            <RutaProtegida rolRequerido="admin">
              <DashboardAdmin />
            </RutaProtegida>
          }
        >
          <Route index element={<EstadisticasAdmin />} />
          <Route path="estadisticas" element={<EstadisticasAdmin />} />
          <Route path="productos" element={<GestionProductos />} />
          <Route path="usuarios" element={<GestionUsuarios />} />
          <Route path="configuracion" element={<ConfiguracionAdmin />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default AppRoutes;
