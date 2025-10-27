import React, { useEffect, useMemo, useState } from "react";
import { productos as BASE } from "../../data/productosBase";
import "../../css/style.css";

/* ==== Utils ==== */
const numeroDesdeCLP = (s) =>
  Number(String(s).replace(/\./g, "").replace("$", "")) || 0;

const CLP = (n) =>
  "$" + (Number(n) || 0).toLocaleString("es-CL");

/* Campos por defecto del formulario */
const emptyForm = {
  nombre: "",
  descripcion: "",
  precio: "",
  imagen: "",
  stock: 1,
  categoria: "General",
};

const STORAGE_KEY = "productos";

/* Normaliza productos base (agrega stock/categoria si faltan) */
const hydrateBase = (arr) =>
  arr.map((p) => ({
    ...p,
    stock: typeof p.stock === "number" ? p.stock : 10,
    categoria: p.categoria || "General",
  }));

const GestionProductos = () => {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const editMode = useMemo(() => editId !== null, [editId]);
  const [filtro, setFiltro] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [msg, setMsg] = useState("");

  /* Seed: localStorage -> (sino) base */
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      setProductos(JSON.parse(raw));
    } else {
      const seeded = hydrateBase(BASE);
      setProductos(seeded);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    }
  }, []);

  /* Persistir */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(productos));
  }, [productos]);

  /* Categorías dinámicas */
  const categorias = useMemo(() => {
    const set = new Set(productos.map((p) => p.categoria || "General"));
    return ["Todas", ...Array.from(set)];
  }, [productos]);

  /* Filtro */
  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const coincideTexto =
        p.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
        p.descripcion.toLowerCase().includes(filtro.toLowerCase());
      const coincideCat =
        categoriaFiltro === "Todas" || p.categoria === categoriaFiltro;
      return coincideTexto && coincideCat;
    });
  }, [productos, filtro, categoriaFiltro]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "stock" ? Number(value) : value }));
  };

  const limpiar = () => {
    setForm(emptyForm);
    setEditId(null);
  };

  const validar = () => {
    if (!form.nombre.trim()) return "Falta el nombre";
    if (!form.descripcion.trim()) return "Falta la descripción";
    if (!String(form.precio).trim()) return "Falta el precio";
    if (!form.imagen.trim()) return "Falta la URL de la imagen";
    if (!form.categoria.trim()) return "Falta la categoría";
    if (Number(form.stock) < 0) return "Stock inválido";
    return "";
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const err = validar();
    if (err) {
      setMsg(`⚠ ${err}`);
      return;
    }

    const precioNum = numeroDesdeCLP(form.precio);
    const productoNormalizado = {
      ...(editMode ? { id: editId } : { id: Date.now() }),
      nombre: form.nombre.trim(),
      descripcion: form.descripcion.trim(),
      precio: CLP(precioNum), // guardamos formateado como usas en el sitio
      imagen: form.imagen.trim(),
      stock: Number(form.stock) || 0,
      categoria: form.categoria.trim(),
    };

    if (editMode) {
      setProductos((prev) =>
        prev.map((p) => (p.id === editId ? productoNormalizado : p))
      );
      setMsg("✅ Producto actualizado");
    } else {
      setProductos((prev) => [productoNormalizado, ...prev]);
      setMsg("✅ Producto agregado");
    }
    limpiar();
    setTimeout(() => setMsg(""), 1300);
  };

  const editar = (p) => {
    setEditId(p.id);
    setForm({
      nombre: p.nombre,
      descripcion: p.descripcion,
      precio: numeroDesdeCLP(p.precio), // al form en número
      imagen: p.imagen,
      stock: p.stock,
      categoria: p.categoria || "General",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    setProductos((prev) => prev.filter((p) => p.id !== id));
    if (editId === id) limpiar();
  };

  return (
    <main className="panel-racing">
      <div className="panel-header">
        <h1>🛠 Gestión de Productos</h1>
        <p className="panel-subtitle">
          Crea, edita y elimina artículos del inventario.
        </p>
      </div>

      {/* ======= Formulario ======= */}
      <section className="contacto-container" style={{ marginBottom: 24 }}>
        <h2 style={{ marginBottom: 10, color: "var(--color-principal)" }}>
          {editMode ? "✏️ Editar producto" : "➕ Agregar producto"}
        </h2>

        <form onSubmit={onSubmit} className="contact-form">
          <div
            className="contacto-grid"
            style={{ gridTemplateColumns: "1fr 1fr" }}
          >
            <div>
              <label>Nombre*</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={onChange}
                placeholder="Volante Logitech G923"
              />
            </div>
            <div>
              <label>Precio (CLP)*</label>
              <input
                name="precio"
                type="number"
                min="0"
                value={form.precio}
                onChange={onChange}
                placeholder="320000"
              />
            </div>

            <div style={{ gridColumn: "1/-1" }}>
              <label>Descripción*</label>
              <input
                name="descripcion"
                value={form.descripcion}
                onChange={onChange}
                placeholder="TrueForce - Simulación de última generación"
              />
            </div>

            <div>
              <label>Stock*</label>
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={onChange}
              />
            </div>

            <div>
              <label>Categoría*</label>
              <input
                name="categoria"
                value={form.categoria}
                onChange={onChange}
                list="categorias"
                placeholder="Volantes / Pedales / Asientos / Modelos F1 / Accesorios"
              />
              <datalist id="categorias">
                <option>Volantes</option>
                <option>Pedales</option>
                <option>Asientos</option>
                <option>Modelos F1</option>
                <option>Accesorios</option>
                <option>General</option>
              </datalist>
            </div>

            <div style={{ gridColumn: "1/-1" }}>
              <label>URL de imagen*</label>
              <input
                name="imagen"
                value={form.imagen}
                onChange={onChange}
                placeholder="https://..."
              />
            </div>
          </div>

          {msg && <p className="auth-message" style={{ marginTop: 8 }}>{msg}</p>}

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button type="submit" className="btn-auth">
              {editMode ? "Guardar cambios" : "Agregar producto"}
            </button>
            {editMode && (
              <button
                type="button"
                className="btn-vaciar"
                onClick={limpiar}
                style={{ background: "var(--color-gris-700)" }}
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>
      </section>

      {/* ======= Filtros ======= */}
      <section
        className="contacto-container"
        style={{ marginBottom: 16, paddingTop: 16 }}
      >
        <div className="contacto-grid" style={{ gridTemplateColumns: "1fr 220px" }}>
          <div>
            <label>Buscar</label>
            <input
              placeholder="Nombre o descripción…"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
            />
          </div>
          <div>
            <label>Categoría</label>
            <select
              value={categoriaFiltro}
              onChange={(e) => setCategoriaFiltro(e.target.value)}
            >
              {categorias.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* ======= Listado ======= */}
      <section className="panel-options">
        {productosFiltrados.map((p) => (
          <article key={p.id} className="panel-card">
            <img
              src={p.imagen}
              alt={p.nombre}
              style={{
                width: "100%",
                height: 160,
                objectFit: "contain",
                background: "#0f0f0f",
                borderRadius: "8px",
                marginBottom: 10,
              }}
              onError={(e) => (e.currentTarget.style.opacity = 0.3)}
            />
            <h3 style={{ marginBottom: 6 }}>{p.nombre}</h3>
            <p style={{ color: "var(--color-texto-sec)", marginBottom: 6 }}>
              {p.descripcion}
            </p>
            <p style={{ fontWeight: 700, marginBottom: 4 }}>{p.precio}</p>
            <p style={{ fontSize: 14, color: "var(--color-texto-sec)" }}>
              Stock: <strong style={{ color: "var(--color-blanco)" }}>{p.stock}</strong> · Categoría:{" "}
              <strong style={{ color: "var(--color-blanco)" }}>{p.categoria}</strong>
            </p>

            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button className="btn-dashboard" onClick={() => editar(p)}>
                Editar
              </button>
              <button
                className="btn-vaciar"
                style={{ background: "var(--color-gris-700)" }}
                onClick={() => eliminar(p.id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}

        {productosFiltrados.length === 0 && (
          <p className="panel-empty">No hay productos para mostrar.</p>
        )}
      </section>
    </main>
  );
};

export default GestionProductos;
