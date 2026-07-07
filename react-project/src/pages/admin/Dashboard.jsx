import React, { useMemo } from 'react';
import { BarChart3, Users, FileText, TrendingUp } from 'lucide-react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import ApplicationCard from '../../components/ApplicationCard';
import { useApplicationStore, useDocumentStore } from '../../stores';

export default function AdminDashboard() {
  const applications = useApplicationStore((state) => state.applications);
  const documents = useDocumentStore((state) => state.documents);

  const stats = useMemo(() => {
    const total = applications.length;
    const approved = applications.filter((a) => a.status === 'aprobada').length;
    const pending = applications.filter((a) => a.status === 'en-revision').length;
    const rejected = applications.filter((a) => a.status === 'rechazada').length;
    const pendingDocs = documents.filter((d) => d.status === 'en-revision').length;

    return { total, approved, pending, rejected, pendingDocs };
  }, [applications, documents]);

  const recentApplications = [...applications]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">Panel de administrador</h1>
          <p className="text-slate-500">Gestión central de solicitudes y recursos</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={FileText} title="Total solicitudes" value={stats.total} color="blue" />
          <StatCard icon={TrendingUp} title="Aprobadas" value={stats.approved} color="green" />
          <StatCard icon={Users} title="En revisión" value={stats.pending} color="purple" />
          <StatCard icon={BarChart3} title="Rechazadas" value={stats.rejected} color="orange" />
        </div>

        {/* Resumen Rápido */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h3 className="font-bold text-lg mb-4">Tasa de aprobación</h3>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                {stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}%
              </div>
              <div>
                <p className="text-slate-500 text-sm">De {stats.total} solicitudes</p>
                <p className="text-2xl font-bold text-slate-900">{stats.approved} aprobadas</p>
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
                <span className="text-slate-600">Convocatorias activas</span>
                <span className="font-bold text-green-600">1</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Solicitudes recientes */}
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
