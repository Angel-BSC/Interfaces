import React, { useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import { useConvocatoriaStore } from '../../stores';

export default function AdminConvocatorias() {
  const { convocatorias, addConvocatoria, updateConvocatoria } = useConvocatoriaStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    startDate: '',
    endDate: '',
    status: 'active',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.startDate || !formData.endDate) {
      toast.error('Completa todos los campos');
      return;
    }

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      toast.error('La fecha de fin debe ser posterior a la de inicio');
      return;
    }

    if (editingId) {
      updateConvocatoria(editingId, formData);
      toast.success('Convocatoria actualizada');
      setEditingId(null);
    } else {
      addConvocatoria(formData);
      toast.success('¡Convocatoria creada!');
    }

    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      startDate: '',
      endDate: '',
      status: 'active',
    });
  };

  const handleEdit = (conv) => {
    setFormData(conv);
    setEditingId(conv.id);
    setShowForm(true);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="section-title">Gestión de convocatorias</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              resetForm();
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Nueva convocatoria
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-6">{editingId ? 'Editar' : 'Crear'} convocatoria</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Título *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Ej. Convocatoria 2026-1"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Estado</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="input-field"
                  >
                    <option value="active">Activa</option>
                    <option value="closed">Cerrada</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Fecha de inicio *</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Fecha de cierre *</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary flex-1">
                  {editingId ? 'Actualizar' : 'Crear'} convocatoria
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Convocatorias List */}
        <div className="space-y-4">
          {convocatorias.length > 0 ? (
            convocatorias.map((conv) => (
              <div key={conv.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{conv.title}</h3>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-slate-500">Inicio</p>
                        <p className="font-semibold">{new Date(conv.startDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Fin</p>
                        <p className="font-semibold">{new Date(conv.endDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Estado</p>
                        <span className={`status-badge ${conv.status === 'active' ? 'status-approved' : 'status-rejected'}`}>
                          {conv.status === 'active' ? 'Activa' : 'Cerrada'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(conv)}
                      className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="card text-center py-12">
              <p className="text-slate-500">No hay convocatorias creadas aún</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
