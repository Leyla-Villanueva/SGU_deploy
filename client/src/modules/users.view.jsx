import { useEffect, useState } from "react";
import UserController from "./users.controller";

export default function UsersView() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    id: null,
    firstName: "",
    secondName: "",
    lastName1: "",
    lastName2: "",
    email: "",
    phoneNumber: "",
  });
  const [searchId, setSearchId] = useState("");

  const loadUsers = async () => {
    const response = await UserController.getAll();
    setUsers(response?.data || []);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = form.id
      ? await UserController.update(form)
      : await UserController.save(form);

    if (response?.error) return alert(response.message);

    alert(form.id ? "Usuario actualizado correctamente" : "Usuario registrado correctamente");
    resetForm();
    loadUsers();
  };

  const resetForm = () => {
    setForm({
      id: null,
      firstName: "",
      secondName: "",
      lastName1: "",
      lastName2: "",
      email: "",
      phoneNumber: "",
    });
  };

  const handleDelete = async (id) => {
    if (confirm("¿Deseas eliminar este usuario?")) {
      await UserController.delete(id);
      loadUsers();
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (searchId.trim() === "") return loadUsers();

    try {
      const response = await UserController.getById(searchId);
      if (response?.data) {
        const userData = response.data.id ? response.data : response.data.value || response.data;
        setUsers([userData]);
      } else {
        alert("Usuario no encontrado.");
        setUsers([]);
      }
    } catch (err) {
      console.error("Error al buscar usuario:", err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row g-4">
        {/* Formulario */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body">
              <h5 className="card-title text-center mb-3">
                {form.id ? "✏️ Editar Usuario" : "➕ Registrar Usuario"}
              </h5>
              <form onSubmit={handleSubmit}>
                {[
                  { label: "Nombre", name: "firstName", required: true },
                  { label: "Segundo Nombre", name: "secondName" },
                  { label: "Apellido Paterno", name: "lastName1", required: true },
                  { label: "Apellido Materno", name: "lastName2" },
                  { label: "Correo", name: "email", type: "email", required: true },
                  { label: "Teléfono", name: "phoneNumber", type: "number" },
                ].map((field) => (
                  <div className="mb-3" key={field.name}>
                    <label className="form-label fw-semibold">{field.label}</label>
                    <input
                      type={field.type || "text"}
                      name={field.name}
                      className="form-control form-control-sm"
                      value={form[field.name]}
                      onChange={handleChange}
                      required={field.required}
                    />
                  </div>
                ))}

                <button type="submit" className="btn btn-success w-100 mt-2">
                  {form.id ? "Actualizar" : "Guardar"}
                </button>

                {form.id && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary w-100 mt-2"
                    onClick={resetForm}
                    
                  >

                    Cancelar
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="card-title mb-0">Lista de Usuarios</h5>
                <form className="d-flex" onSubmit={handleSearch}>
                  <input
                    type="number"
                    className="form-control form-control-sm me-2"
                    placeholder="Buscar por ID..."
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                  />
                  <button type="submit" className="btn btn-outline-primary btn-sm">
                    Buscar
                  </button>
                </form>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Correo</th>
                      <th>Teléfono</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length > 0 ? (
                      users.map((u) => (
                        <tr key={u.id}>
                          <td>{u.id}</td>
                          <td>{`${u.firstName} ${u.secondName || ""} ${u.lastName1} ${u.lastName2 || ""}`}</td>
                          <td>{u.email}</td>
                          <td>{u.phoneNumber}</td>
                          <td className="text-center">
                            <button
                              className="btn btn-sm btn-outline-warning me-2"
                              onClick={() => setForm(u)}
                            >
                              Editar
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(u.id)}
                            >
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center text-muted py-3">
                          No hay usuarios registrados
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
