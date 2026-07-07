import React from 'react';
import { Wallet, Download } from 'lucide-react';
import Layout from '../../components/Layout';
import { useAuthStore, usePaymentStore } from '../../stores';

export default function StudentPayments() {
  const user = useAuthStore((state) => state.user);
  const payments = usePaymentStore((state) => state.payments);

  const studentPayments = payments.filter((p) => p.studentId === user.id);
  const totalAmount = studentPayments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title">Historial de pagos</h1>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-50 rounded-lg text-green-600">
                <Wallet size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-sm">Monto total</p>
                <p className="text-3xl font-bold text-slate-900">${totalAmount}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                <Wallet size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-sm">Pagos recibidos</p>
                <p className="text-3xl font-bold text-slate-900">{studentPayments.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 rounded-lg text-purple-600">
                <Download size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-sm">Promedio por pago</p>
                <p className="text-3xl font-bold text-slate-900">
                  ${studentPayments.length > 0 ? (totalAmount / studentPayments.length).toFixed(0) : 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payments Table */}
        <div className="card">
          <h2 className="text-xl font-bold mb-6">Detalles de pagos</h2>
          {studentPayments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Fecha</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Concepto</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Monto</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Estado</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {studentPayments.map((payment) => (
                    <tr key={payment.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4">{new Date(payment.date).toLocaleDateString()}</td>
                      <td className="py-3 px-4 font-medium text-slate-900">{payment.concept}</td>
                      <td className="py-3 px-4 font-semibold text-slate-900">${payment.amount}</td>
                      <td className="py-3 px-4">
                        <span className="status-badge status-approved">
                          {payment.status === 'pagado' ? 'Pagado' : 'Pendiente'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          Descargar comprobante
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              <Wallet size={48} className="mx-auto mb-2 opacity-20" />
              <p>No hay pagos registrados aún</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
