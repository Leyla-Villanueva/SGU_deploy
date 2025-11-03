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
    if (response && response.data) {
      setUsers(response.data);
    } else {
      setUsers([]);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let response;

    if (form.id) {
      response = await UserController.update(form);
    } else {
      response = await UserController.save(form);
    }

    if (response?.error) {
      alert(response.message);
      return;
    }

    alert(
      form.id
        ? "Usuario actualizado correctamente"
        : "Usuario registrado correctamente"
    );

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

    if (searchId.trim() === "") {
      loadUsers();
      return;
    }

    try {
      const response = await UserController.getById(searchId);
      if (response && response.data) {
        const userData = response.data.id
          ? response.data
          : response.data.value || response.data;
        setUsers([userData]);
      } else {
        setUsers([]);
        alert("Usuario no encontrado.");
      }
    } catch (err) {
      console.error("Error al buscar usuario:", err);
    }
  };

 return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Gestión de Usuarios</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulario */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <UserPlus className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-semibold text-gray-800">
                  {form.id ? "Editar Usuario" : "Nuevo Usuario"}
                </h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Segundo Nombre
                  </label>
                  <input
                    type="text"
                    name="secondName"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={form.secondName}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Apellido Paterno *
                  </label>
                  <input
                    type="text"
                    name="lastName1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={form.lastName1}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Apellido Materno
                  </label>
                  <input
                    type="text"
                    name="lastName2"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={form.lastName2}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Correo *
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    maxLength={10}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={form.phoneNumber}
                    onChange={handleChange}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
                >
                  {form.id ? "Actualizar Usuario" : "Guardar Usuario"}
                </button>

                {form.id && (
                  <button
                    onClick={resetForm}
                    className="w-full bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Lista de Usuarios */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">
                  Lista de Usuarios
                </h2>
                
                <div className="flex gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                      placeholder="Buscar por ID..."
                      value={searchId}
                      onChange={(e) => setSearchId(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={handleSearch}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200"
                  >
                    Buscar
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">ID</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Nombre</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Correo</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Teléfono</th>
                      <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length > 0 ? (
                      users.map((u) => (
                        <tr key={u.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                          <td className="py-3 px-4 text-sm text-gray-600">{u.id}</td>
                          <td className="py-3 px-4 text-sm text-gray-800">
                            {`${u.firstName} ${u.secondName} ${u.lastName1} ${u.lastName2}`.trim()}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{u.email}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{u.phoneNumber}</td>
                          <td className="py-3 px-4">
                            <div className="flex justify-center gap-2">
                              <button
                                onClick={() => setForm(u)}
                                className="p-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition duration-200"
                                title="Editar"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(u.id)}
                                className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition duration-200"
                                title="Eliminar"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                              <UserPlus className="w-8 h-8 text-gray-400" />
                            </div>
                            <p className="text-gray-500 font-medium">No hay usuarios registrados</p>
                            <p className="text-sm text-gray-400">Comienza agregando tu primer usuario</p>
                          </div>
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
