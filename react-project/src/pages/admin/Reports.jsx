import React, { useMemo } from 'react';
import { BarChart3, TrendingUp, Users, Award, Download } from 'lucide-react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import { useApplicationStore, useAuthStore } from '../../stores';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function AdminReports() {
  const applications = useApplicationStore((state) => state.applications);
  const users = useAuthStore((state) => state.users);

  const stats = useMemo(() => ({
    total: applications.length,
    approved: applications.filter((a) => a.status === 'aprobada').length,
    pending: applications.filter((a) => a.status === 'en-revision').length,
    rejected: applications.filter((a) => a.status === 'rechazada').length,
    avgGpa: applications.length > 0 ? (applications.reduce((sum, a) => sum + parseFloat(a.gpa || 0), 0) / applications.length).toFixed(2) : 0,
    avgIncome: applications.length > 0 ? (applications.reduce((sum, a) => sum + parseFloat(a.income || 0), 0) / applications.length).toFixed(0) : 0,
  }), [applications]);

  const approvalsByProgram = useMemo(() => {
    return applications.reduce((acc, app) => {
      const key = app.program || 'Sin programa';
      if (!acc[key]) acc[key] = { total: 0, approved: 0 };
      acc[key].total += 1;
      if (app.status === 'aprobada') acc[key].approved += 1;
      return acc;
    }, {});
  }, [applications]);

  const approvalsByHelp = useMemo(() => {
    return applications.reduce((acc, app) => {
      const key = app.helpType || 'Sin tipo';
      if (!acc[key]) acc[key] = { total: 0, approved: 0 };
      acc[key].total += 1;
      if (app.status === 'aprobada') acc[key].approved += 1;
      return acc;
    }, {});
  }, [applications]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
    scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
  };

  const statusChart = {
    labels: ['Aprobadas', 'En revision', 'Rechazadas'],
    datasets: [{
      data: [stats.approved, stats.pending, stats.rejected],
      backgroundColor: ['#16a34a', '#f59e0b', '#dc2626'],
      borderWidth: 0,
    }],
  };

  const programChart = {
    labels: Object.keys(approvalsByProgram),
    datasets: [{
      label: 'Solicitudes',
      data: Object.values(approvalsByProgram).map((item) => item.total),
      backgroundColor: '#2563eb',
      borderRadius: 6,
    }],
  };

  const getStudentName = (studentId) => users.find((user) => user.id === studentId)?.name || `Estudiante ${studentId}`;

  const exportPdf = () => {
    const generatedAt = new Date().toLocaleString();
    const rows = applications.map((app) => `
      <tr>
        <td>${getStudentName(app.studentId)}</td>
        <td>${app.program || ''}</td>
        <td>${app.helpType || ''}</td>
        <td>${app.semester || ''}</td>
        <td>${app.gpa || ''}</td>
        <td>${app.status || ''}</td>
      </tr>
    `).join('');

    const reportWindow = window.open('', '_blank');
    reportWindow.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>Reporte de solicitudes</title>
          <style>
            body { font-family: Arial, sans-serif; color: #0f172a; margin: 32px; }
            h1 { margin-bottom: 4px; }
            .muted { color: #64748b; font-size: 12px; }
            .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin: 24px 0; }
            .stat { border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; }
            .stat strong { display: block; font-size: 24px; margin-top: 4px; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th, td { border: 1px solid #e2e8f0; padding: 8px; text-align: left; }
            th { background: #f8fafc; }
            @media print { button { display: none; } body { margin: 18px; } }
          </style>
        </head>
        <body>
          <button onclick="window.print()">Guardar como PDF</button>
          <h1>Reporte de solicitudes de becas</h1>
          <p class="muted">Generado: ${generatedAt}</p>
          <div class="stats">
            <div class="stat">Total<strong>${stats.total}</strong></div>
            <div class="stat">Aprobadas<strong>${stats.approved}</strong></div>
            <div class="stat">En revision<strong>${stats.pending}</strong></div>
            <div class="stat">Rechazadas<strong>${stats.rejected}</strong></div>
          </div>
          <p><strong>Promedio academico:</strong> ${stats.avgGpa} | <strong>Ingreso promedio:</strong> $${stats.avgIncome}</p>
          <h2>Detalle de solicitudes</h2>
          <table>
            <thead>
              <tr>
                <th>Estudiante</th>
                <th>Programa</th>
                <th>Tipo de ayuda</th>
                <th>Semestre</th>
                <th>Promedio</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>${rows || '<tr><td colspan="6">No hay solicitudes registradas</td></tr>'}</tbody>
          </table>
        </body>
      </html>
    `);
    reportWindow.document.close();
    reportWindow.focus();
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="section-title mb-1">Reportes y estadisticas</h1>
            <p className="text-sm text-slate-500">Indicadores calculados en tiempo real desde las solicitudes guardadas.</p>
          </div>
          <button onClick={exportPdf} className="btn-primary flex items-center justify-center gap-2">
            <Download size={18} />
            Exportar PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={BarChart3} title="Total solicitudes" value={stats.total} color="blue" />
          <StatCard icon={TrendingUp} title="Aprobadas" value={stats.approved} color="green" />
          <StatCard icon={Award} title="Promedio GPA" value={stats.avgGpa} color="purple" />
          <StatCard icon={Users} title="Ingreso promedio" value={`$${stats.avgIncome}`} color="orange" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h2 className="text-lg font-bold mb-6">Distribucion por estado</h2>
            <div className="h-72">
              <Doughnut data={statusChart} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-bold mb-6">Solicitudes por programa</h2>
            <div className="h-72">
              {Object.keys(approvalsByProgram).length > 0 ? (
                <Bar data={programChart} options={chartOptions} />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500">No hay datos suficientes</div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h2 className="text-lg font-bold mb-6">Aprobacion por programa</h2>
            <div className="space-y-4">
              {Object.entries(approvalsByProgram).map(([program, data]) => {
                const rate = data.total > 0 ? Math.round((data.approved / data.total) * 100) : 0;
                return (
                  <div key={program}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{program}</span>
                      <span className="text-sm font-semibold text-slate-900">{data.approved}/{data.total} ({rate}%)</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${rate}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-bold mb-6">Aprobacion por tipo de ayuda</h2>
            <div className="space-y-4">
              {Object.entries(approvalsByHelp).map(([helpType, data]) => {
                const rate = data.total > 0 ? Math.round((data.approved / data.total) * 100) : 0;
                return (
                  <div key={helpType}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{helpType}</span>
                      <span className="text-sm font-semibold text-slate-900">{data.approved}/{data.total} ({rate}%)</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-emerald-600 h-2 rounded-full" style={{ width: `${rate}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
