import React, { useMemo } from 'react';
import { BarChart3, Users, FileText, TrendingUp, Clock, Wallet } from 'lucide-react';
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
import ApplicationCard from '../../components/ApplicationCard';
import { useApplicationStore, useDocumentStore, usePaymentStore } from '../../stores';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function AdminDashboard() {
  const applications = useApplicationStore((state) => state.applications);
  const documents = useDocumentStore((state) => state.documents);
  const payments = usePaymentStore((state) => state.payments);

  const stats = useMemo(() => {
    const total = applications.length;
    const approved = applications.filter((a) => a.status === 'aprobada').length;
    const pending = applications.filter((a) => a.status === 'en-revision').length;
    const rejected = applications.filter((a) => a.status === 'rechazada').length;
    const pendingDocs = documents.filter((d) => d.status === 'en-revision').length;
    const approvedDocs = documents.filter((d) => d.status === 'approved').length;
    const rejectedDocs = documents.filter((d) => d.status === 'rejected').length;
    const paidAmount = payments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

    return { total, approved, pending, rejected, pendingDocs, approvedDocs, rejectedDocs, paidAmount };
  }, [applications, documents, payments]);

  const helpTypeCounts = useMemo(() => {
    return applications.reduce((acc, app) => {
      const key = app.helpType || 'Sin tipo';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
  }, [applications]);

  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  const statusChart = {
    labels: ['Aprobadas', 'En revision', 'Rechazadas'],
    datasets: [{
      data: [stats.approved, stats.pending, stats.rejected],
      backgroundColor: ['#16a34a', '#f59e0b', '#dc2626'],
      borderWidth: 0,
    }],
  };

  const helpTypeChart = {
    labels: Object.keys(helpTypeCounts),
    datasets: [{
      label: 'Solicitudes',
      data: Object.values(helpTypeCounts),
      backgroundColor: '#2563eb',
      borderRadius: 6,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
    },
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="section-title">Panel de administrador</h1>
          <p className="text-slate-500">Gestion central de solicitudes, documentos y desembolsos</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={FileText} title="Total solicitudes" value={stats.total} color="blue" />
          <StatCard icon={TrendingUp} title="Aprobadas" value={stats.approved} color="green" />
          <StatCard icon={Clock} title="En revision" value={stats.pending} color="purple" />
          <StatCard icon={Wallet} title="Desembolsado" value={`$${stats.paidAmount.toFixed(0)}`} color="orange" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="card lg:col-span-1">
            <h3 className="font-bold text-lg mb-4">Estado de solicitudes</h3>
            <div className="h-64">
              <Doughnut data={statusChart} options={chartOptions} />
            </div>
          </div>

          <div className="card lg:col-span-2">
            <h3 className="font-bold text-lg mb-4">Solicitudes por tipo de ayuda</h3>
            <div className="h-64">
              {Object.keys(helpTypeCounts).length > 0 ? (
                <Bar data={helpTypeChart} options={{ ...chartOptions, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }} />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500">No hay datos suficientes</div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h3 className="font-bold text-lg mb-4">Tasa de aprobacion</h3>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                {stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}%
              </div>
              <div>
                <p className="text-slate-500 text-sm">De {stats.total} solicitudes registradas</p>
                <p className="text-2xl font-bold text-slate-900">{stats.approved} aprobadas</p>
                <p className="text-sm text-slate-500">{stats.rejected} rechazadas</p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-bold text-lg mb-4">Acciones pendientes</h3>
            <ul className="space-y-2">
              <li className="flex justify-between items-center">
                <span className="text-slate-600">Revisar solicitudes</span>
                <span className="font-bold text-blue-600">{stats.pending}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-slate-600">Documentos por verificar</span>
                <span className="font-bold text-orange-600">{stats.pendingDocs}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-slate-600">Documentos aprobados</span>
                <span className="font-bold text-green-600">{stats.approvedDocs}</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-slate-600">Documentos rechazados</span>
                <span className="font-bold text-red-600">{stats.rejectedDocs}</span>
              </li>
            </ul>
          </div>
        </div>

        <section>
          <h2 className="section-title">Solicitudes recientes</h2>
          {recentApplications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentApplications.map((app) => (
                <ApplicationCard key={app.id} app={app} role="admin" />
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <FileText size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500">No hay solicitudes</p>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
