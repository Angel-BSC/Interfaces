import React, { useState } from 'react';
import { Mail, Phone, BookOpen, Award, Edit2, Save, X } from 'lucide-react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import { useAuthStore, useApplicationStore } from '../../stores';

export default function StudentProfile() {
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const applications = useApplicationStore((state) => state.applications);
  const studentApps = applications.filter((a) => a.studentId === user.id);
  
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    cedula: user?.cedula || '',
    email: user?.email || '',
    semester: user?.semester || '',
  });
  const [errors, setErrors] = useState({});
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es requerido';
    if (!formData.cedula.trim()) newErrors.cedula = 'La cédula es requerida';
    if (!formData.email.trim()) newErrors.email = 'El email es requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!formData.semester || isNaN(Number(formData.semester)) || Number(formData.semester) <= 0) {
      newErrors.semester = 'Semestre inválido';
    }
    return newErrors;
  };

  const handleSave = () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    updateUser(formData);
    setEditMode(false);
    setErrors({});
    toast.success('Perfil actualizado exitosamente');
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      cedula: user?.cedula || '',
      email: user?.email || '',
      semester: user?.semester || '',
    });
    setEditMode(false);
    setErrors({});
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="section-title">Mi Perfil</h1>
          {!editMode && (
            <button
              onClick={() => setEditMode(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              <Edit2 size={18} />
              Editar
            </button>
          )}
        </div>

        {/* Personal Info */}
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-6">Información personal</h2>
          {editMode ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cédula</label>
                <input
                  type="text"
                  value={formData.cedula}
                  onChange={(e) => setFormData({ ...formData, cedula: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.cedula ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.cedula && <p className="text-red-500 text-sm mt-1">{errors.cedula}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Semestre</label>
                <input
                  type="number"
                  min="1"
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.semester ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.semester && <p className="text-red-500 text-sm mt-1">{errors.semester}</p>}
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
                >
                  <Save size={18} />
                  Guardar
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-lg transition"
                >
                  <X size={18} />
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-slate-500 text-sm">Nombre completo</p>
                <p className="text-lg font-semibold text-slate-900">{user?.name}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Cédula</p>
                <p className="text-lg font-semibold text-slate-900">{user?.cedula || 'No especificada'}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Correo electrónico</p>
                <p className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Mail size={18} /> {user?.email}
                </p>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Usuario</p>
                <p className="text-lg font-semibold text-slate-900">{user?.username}</p>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Rol</p>
                <p className="text-lg font-semibold text-slate-900 capitalize">
                  {user?.role === 'student' ? 'Estudiante' : 'Administrador'}
                </p>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Semestre</p>
                <p className="text-lg font-semibold text-slate-900">{user?.semester || 'No especificado'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                <BookOpen size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-sm">Total de solicitudes</p>
                <p className="text-3xl font-bold text-slate-900">{studentApps.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-50 rounded-lg text-green-600">
                <Award size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-sm">Aprobadas</p>
                <p className="text-3xl font-bold text-slate-900">
                  {studentApps.filter((a) => a.status === 'aprobada').length}
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 rounded-lg text-purple-600">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-sm">En revisión</p>
                <p className="text-3xl font-bold text-slate-900">
                  {studentApps.filter((a) => a.status === 'en-revision').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Application History */}
        <div className="card">
          <h2 className="text-xl font-bold mb-6">Historial de solicitudes</h2>
          {studentApps.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Tipo</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Programa</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Fecha</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {studentApps.map((app) => (
                    <tr key={app.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-slate-900">{app.helpType}</td>
                      <td className="py-3 px-4 text-slate-600">{app.program}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`status-badge ${
                            app.status === 'aprobada'
                              ? 'status-approved'
                              : app.status === 'rechazada'
                              ? 'status-rejected'
                              : 'status-pending'
                          }`}
                        >
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-center text-slate-500 py-8">No tienes historial de solicitudes aún.</p>
          )}
        </div>
      </div>
    </Layout>
  );
}
