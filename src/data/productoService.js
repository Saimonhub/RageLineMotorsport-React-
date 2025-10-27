// src/data/productoService.js
const KEY = "productos";

export const getProductos = () =>
  JSON.parse(localStorage.getItem(KEY) || "[]");

export const saveProductos = (arr) =>
  localStorage.setItem(KEY, JSON.stringify(arr));

export const upsertProducto = (producto) => {
  const lista = getProductos();
  const i = lista.findIndex((p) => p.id === producto.id);
  if (i >= 0) lista[i] = producto;
  else lista.unshift(producto);
  saveProductos(lista);
  return lista;
};

export const deleteProducto = (id) => {
  const lista = getProductos().filter((p) => p.id !== id);
  saveProductos(lista);
  return lista;
};
