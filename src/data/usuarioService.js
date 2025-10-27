// 📌 src/data/usuarioService.js

// Clave para LocalStorage
const KEY = "usuarios";

// ✅ Obtener todos los usuarios
export const getUsuarios = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error al leer usuarios:", error);
    return [];
  }
};

// ✅ Guardar lista completa de usuarios
export const saveUsuarios = (arr) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(arr));
  } catch (error) {
    console.error("Error al guardar usuarios:", error);
  }
};

// ✅ Agregar o actualizar usuario (upsert)
export const upsertUsuario = (usuario) => {
  if (!usuario?.email) {
    console.warn("Intento de agregar usuario sin email");
    return getUsuarios();
  }

  const lista = getUsuarios();
  const index = lista.findIndex((u) => u.email === usuario.email);

  if (index >= 0) {
    // Actualiza solo los datos cambiados
    lista[index] = { ...lista[index], ...usuario };
  } else {
    // Si es nuevo usuario, activar por defecto
    lista.unshift({ ...usuario, activo: true });
  }

  saveUsuarios(lista);
  return lista;
};

// ✅ Eliminar usuario
export const deleteUsuario = (email) => {
  const nuevaLista = getUsuarios().filter((u) => u.email !== email);
  saveUsuarios(nuevaLista);
  return nuevaLista;
};

// ✅ Cambiar rol entre admin / cliente
export const toggleRol = (email) => {
  const lista = getUsuarios().map((u) =>
    u.email === email ? { ...u, rol: u.rol === "admin" ? "cliente" : "admin" } : u
  );
  saveUsuarios(lista);
  return lista;
};

// ✅ Bloquear / activar usuario
export const toggleActivo = (email) => {
  const lista = getUsuarios().map((u) =>
    u.email === email ? { ...u, activo: !u.activo } : u
  );
  saveUsuarios(lista);
  return lista;
};

// 🔥 Export default opcional para mantener compatibilidad si lo deseas importar todo
export default {
  getUsuarios,
  saveUsuarios,
  upsertUsuario,
  deleteUsuario,
  toggleRol,
  toggleActivo,
};
