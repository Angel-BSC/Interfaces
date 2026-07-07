import React, { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import { useRequisitosStore } from '../../stores';

export default function AdminRequisitos() {
  const { requisitos, updateRequisitos } = useRequisitosStore();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ helpType: '', requirements: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.helpType || !formData.requirements) {
      toast.error('Completa todos los campos');
      return;
    }

    const reqs = formData.requirements.split('\n').filter((r) => r.trim());

    if (editingId) {
      const updated = requisitos.map((r) =>
        r.id === editingId ? { ...r, helpType: formData.helpType, requirements: reqs } : r
      );
      updateRequisitos(updated);
      toast.success('Requisito actualizado');
      setEditingId(null);
    } else {
      const newRequisitos = [
        ...requisitos,
        { id: Date.now(), helpType: formData.helpType, requirements: reqs },
      ];
      updateRequisitos(newRequisitos);
      toast.success('¡Requisito creado!');
    }

    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({ helpType: '', requirements: '' });
  };

  const handleEdit = (req) => {
    setFormData({
      helpType: req.helpType,
      requirements: req.requirements.join('\n'),
    });
    setEditingId(req.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const updated = requisitos.filter((r) => r.id !== id);
    updateRequisitos(updated);
    toast.success('Requisito eliminado');
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="section-title">Gestión de requisitos</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              resetForm();
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Nuevo requisito
          </button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-6">{editingId ? 'Editar' : 'Crear'} requisito</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Tipo de ayuda *</label>
                <input
                  type="text"
                  value={formData.helpType}
                  onChange={(e) => setFormData({ ...formData, helpType: e.target.value })}
                  placeholder="Ej. Beca completa"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Requisitos (uno por línea) *</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="Certificado de notas&#10;Comprobante de ingresos&#10;Matricula vigente"
                  rows="4"
                  className="input-field"
                />
                <p className="text-xs text-slate-500 mt-2">Ingresa un requisito por línea</p>
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary flex-1">
                  {editingId ? 'Actualizar' : 'Crear'} requisito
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

        {/* Requisitos List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {requisitos.map((req) => (
            <div key={req.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">{req.helpType}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(req)}
                    className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(req.id)}
                    className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <ul className="space-y-2">
                {req.requirements.map((requirement, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="mt-1 w-2 h-2 bg-blue-600 rounded-full flex-shrink-0" />
                    {requirement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
