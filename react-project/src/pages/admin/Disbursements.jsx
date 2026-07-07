import React, { useState } from 'react';
import { DollarSign, Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import { usePaymentStore, useApplicationStore, useAuthStore } from '../../stores';

export default function AdminDisbursements() {
  const { payments, addPayment, getAllPayments } = usePaymentStore();
  const { applications } = useApplicationStore();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    studentId: '',
    concept: '',
    amount: '',
  });

  const allPayments = getAllPayments();
  
  const { users } = useAuthStore();
  const getStudentName = (studentId) => {
    const u = users.find(x => x.id === Number(studentId));
    return u ? u.name : `Estudiante ${studentId}`;
  };

  const getApprovedApplications = () => {
    return applications.filter(a => a.status === 'aprobada');
  };

  const resetForm = () => {
    setFormData({ studentId: '', concept: '', amount: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.studentId || !formData.concept || !formData.amount) {
      toast.error('Completa todos los campos');
      return;
    }

    if (isNaN(formData.amount) || parseFloat(formData.amount) <= 0) {
      toast.error('El monto debe ser un número positivo');
      return;
    }

    addPayment({
      studentId: parseInt(formData.studentId),
      concept: formData.concept,
      amount: parseFloat(formData.amount),
      status: 'pagado',
    });

    toast.success('Pago registrado correctamente');
    resetForm();
    setShowForm(false);
  };

  const totalDisbursed = allPayments.reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="section-title">Desembolsos y pagos</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              resetForm();
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Registrar pago
          </button>
        </div>

        {/* Summary Card */}
        <div className="card mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-blue-600 text-white rounded-full">
              <DollarSign size={32} />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total desembolsado</p>
              <p className="text-4xl font-bold text-slate-900">${totalDisbursed.toFixed(2)}</p>
              <p className="text-sm text-slate-500">{allPayments.length} pagos registrados</p>
            </div>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-6">Registrar nuevo pago</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Estudiante *</label>
                  <select
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Selecciona estudiante...</option>
                    {getApprovedApplications().map((app) => (
                      <option key={app.id} value={app.studentId}>
                        {getStudentName(app.studentId)} (ID: {app.studentId})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Concepto *</label>
                  <input
                    type="text"
                    value={formData.concept}
                    onChange={(e) => setFormData({ ...formData, concept: e.target.value })}
                    placeholder="Ej. Beca completa"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Monto ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="Ej. 500.00"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button type="submit" className="btn-primary flex-1">
                  Registrar pago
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

        {/* Payments List */}
        <div className="card">
          <h2 className="text-xl font-bold mb-6">Historial de pagos ({allPayments.length})</h2>
          {allPayments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Estudiante</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Concepto</th>
                    <th className="text-right py-3 px-4 font-semibold text-slate-700">Monto</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Fecha</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {allPayments.map((payment) => (
                    <tr key={payment.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-slate-900">
                        {getStudentName(payment.studentId)}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{payment.studentId}</td>
                      <td className="py-3 px-4 text-slate-600">{payment.concept}</td>
                      <td className="py-3 px-4 text-right font-bold text-slate-900">
                        ${payment.amount.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {new Date(payment.date).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className="status-badge status-approved">{payment.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500">
              <DollarSign size={48} className="mx-auto mb-4 opacity-20" />
              <p>No hay pagos registrados aún</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
