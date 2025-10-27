// 📌 usuarioService.spec.js
import {
  getUsuarios,
  saveUsuarios,
  upsertUsuario,
  deleteUsuario,
  toggleRol,
  toggleActivo
} from "./usuarioService";

describe("🚀 Pruebas de usuarioService", () => {

  beforeEach(() => {
    // Limpia el localStorage antes de cada test
    localStorage.clear();
  });

  it("debería agregar un nuevo usuario correctamente", () => {
    const usuario = { email: "test@correo.com", password: "1234", rol: "cliente" };
    upsertUsuario(usuario);
    const lista = getUsuarios();
    expect(lista.length).toBe(1);
    expect(lista[0].email).toBe("test@correo.com");
  });

  it("no debería agregar usuario si no tiene email", () => {
    const usuario = { password: "1234", rol: "cliente" };
    upsertUsuario(usuario);
    const lista = getUsuarios();
    expect(lista.length).toBe(0);
  });

  it("debería actualizar un usuario existente", () => {
    const usuario = { email: "user@test.com", password: "1234", rol: "cliente" };
    upsertUsuario(usuario);

    // Actualizar password
    upsertUsuario({ email: "user@test.com", password: "abcd" });

    const lista = getUsuarios();
    expect(lista[0].password).toBe("abcd");
  });

  it("debería eliminar un usuario", () => {
    upsertUsuario({ email: "test@correo.com", password: "1234", rol: "cliente" });
    deleteUsuario("test@correo.com");
    const lista = getUsuarios();
    expect(lista.length).toBe(0);
  });

  it("debería cambiar el rol entre cliente y admin", () => {
    upsertUsuario({ email: "user@test.com", password: "1234", rol: "cliente" });

    toggleRol("user@test.com");
    let lista = getUsuarios();
    expect(lista[0].rol).toBe("admin");

    toggleRol("user@test.com");
    lista = getUsuarios();
    expect(lista[0].rol).toBe("cliente");
  });

  it("debería bloquear y activar un usuario", () => {
    upsertUsuario({ email: "user@test.com", password: "1234", rol: "cliente" });

    toggleActivo("user@test.com");
    let lista = getUsuarios();
    expect(lista[0].activo).toBeFalse();

    toggleActivo("user@test.com");
    lista = getUsuarios();
    expect(lista[0].activo).toBeTrue();
  });

});

