import React from 'react';
import { Wallet, Download } from 'lucide-react';
import Layout from '../../components/Layout';
import { useAuthStore, usePaymentStore } from '../../stores';

export default function StudentPayments() {
  const user = useAuthStore((state) => state.user);
  const payments = usePaymentStore((state) => state.payments);

  const studentPayments = payments.filter((p) => p.studentId === user.id);
  const totalAmount = studentPayments.reduce((sum, p) => sum + p.amount, 0);

  const openReceipt = (payment) => {
    const receiptWindow = window.open('', '_blank');
    if (!receiptWindow) return;

    const receiptNumber = `SB-${payment.id}`;
    const date = new Date(payment.date).toLocaleDateString();
    const generatedAt = new Date().toLocaleString();

    receiptWindow.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>Comprobante ${receiptNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; color: #0f172a; margin: 0; background: #f8fafc; }
            .page { max-width: 720px; margin: 32px auto; background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 32px; }
            .header { display: flex; justify-content: space-between; gap: 24px; border-bottom: 1px solid #e2e8f0; padding-bottom: 18px; }
            .brand { font-size: 24px; font-weight: 700; }
            .muted { color: #64748b; font-size: 13px; }
            .badge { display: inline-block; padding: 6px 12px; border-radius: 999px; background: #dcfce7; color: #166534; font-weight: 700; font-size: 12px; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 24px 0; }
            .box { border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; }
            .label { color: #64748b; font-size: 12px; margin-bottom: 4px; }
            .value { font-size: 16px; font-weight: 700; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border-bottom: 1px solid #e2e8f0; padding: 12px 8px; text-align: left; }
            th { color: #475569; font-size: 12px; text-transform: uppercase; }
            .total { font-size: 26px; font-weight: 800; text-align: right; margin-top: 18px; }
            .actions { max-width: 720px; margin: 24px auto 0; text-align: right; }
            button { background: #2563eb; color: white; border: 0; border-radius: 8px; padding: 12px 18px; font-weight: 700; cursor: pointer; }
            @media print {
              body { background: white; }
              .page { margin: 0; max-width: none; border: 0; border-radius: 0; }
              .actions { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="actions">
            <button onclick="window.print()">Guardar como PDF</button>
          </div>
          <main class="page">
            <div class="header">
              <div>
                <div class="brand">Sistema de Becas ULEAM</div>
                <div class="muted">Comprobante de desembolso economico</div>
              </div>
              <div style="text-align:right">
                <div class="badge">${payment.status === 'pagado' ? 'PAGADO' : 'PENDIENTE'}</div>
                <div class="muted" style="margin-top:8px">No. ${receiptNumber}</div>
              </div>
            </div>

            <div class="grid">
              <div class="box">
                <div class="label">Estudiante</div>
                <div class="value">${user.name}</div>
              </div>
              <div class="box">
                <div class="label">Cedula</div>
                <div class="value">${user.cedula || 'No registrada'}</div>
              </div>
              <div class="box">
                <div class="label">Fecha de pago</div>
                <div class="value">${date}</div>
              </div>
              <div class="box">
                <div class="label">Fecha de emision</div>
                <div class="value">${generatedAt}</div>
              </div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Concepto</th>
                  <th>Estado</th>
                  <th style="text-align:right">Monto</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>${payment.concept}</td>
                  <td>${payment.status === 'pagado' ? 'Pagado' : 'Pendiente'}</td>
                  <td style="text-align:right">$${Number(payment.amount || 0).toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
            <div class="total">Total: $${Number(payment.amount || 0).toFixed(2)}</div>
            <p class="muted" style="margin-top:30px">Este comprobante fue generado automaticamente por el prototipo del Sistema de Becas ULEAM.</p>
          </main>
        </body>
      </html>
    `);
    receiptWindow.document.close();
    receiptWindow.focus();
  };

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
                        <button onClick={() => openReceipt(payment)} className="text-blue-600 hover:text-blue-700 font-medium text-sm">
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
