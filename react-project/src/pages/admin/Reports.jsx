import React from 'react';
import { BarChart3, TrendingUp, Users, Award } from 'lucide-react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import { useApplicationStore } from '../../stores';

export default function AdminReports() {
  const applications = useApplicationStore((state) => state.applications);

  const stats = {
    total: applications.length,
    approved: applications.filter((a) => a.status === 'aprobada').length,
    avgGpa: applications.length > 0 ? (applications.reduce((sum, a) => sum + parseFloat(a.gpa || 0), 0) / applications.length).toFixed(2) : 0,
    avgIncome: applications.length > 0 ? (applications.reduce((sum, a) => sum + parseFloat(a.income || 0), 0) / applications.length).toFixed(0) : 0,
  };

  const approvalsByProgram = {};
  applications.forEach((app) => {
    if (!approvalsByProgram[app.program]) {
      approvalsByProgram[app.program] = { total: 0, approved: 0 };
    }
    approvalsByProgram[app.program].total++;
    if (app.status === 'aprobada') {
      approvalsByProgram[app.program].approved++;
    }
  });

  const approvalsByHelp = {};
  applications.forEach((app) => {
    if (!approvalsByHelp[app.helpType]) {
      approvalsByHelp[app.helpType] = { total: 0, approved: 0 };
    }
    approvalsByHelp[app.helpType].total++;
    if (app.status === 'aprobada') {
      approvalsByHelp[app.helpType].approved++;
    }
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <h1 className="section-title">Reportes y estadísticas</h1>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={BarChart3} title="Total solicitudes" value={stats.total} color="blue" />
          <StatCard icon={TrendingUp} title="Aprobadas" value={stats.approved} color="green" />
          <StatCard icon={Award} title="Promedio GPA" value={stats.avgGpa} color="purple" />
          <StatCard icon={Users} title="Ingreso promedio" value={`$${stats.avgIncome}`} color="orange" />
        </div>

        {/* Charts Placeholders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Por Programa */}
          <div className="card">
            <h2 className="text-lg font-bold mb-6">Solicitudes por programa</h2>
            <div className="space-y-4">
              {Object.entries(approvalsByProgram).map(([program, data]) => {
                const rate = data.total > 0 ? Math.round((data.approved / data.total) * 100) : 0;
                return (
                  <div key={program}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{program}</span>
                      <span className="text-sm font-semibold text-slate-900">
                        {data.approved}/{data.total} ({rate}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Por Tipo de Ayuda */}
          <div className="card">
            <h2 className="text-lg font-bold mb-6">Solicitudes por tipo de ayuda</h2>
            <div className="space-y-4">
              {Object.entries(approvalsByHelp).map(([helpType, data]) => {
                const rate = data.total > 0 ? Math.round((data.approved / data.total) * 100) : 0;
                return (
                  <div key={helpType}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">{helpType}</span>
                      <span className="text-sm font-semibold text-slate-900">
                        {data.approved}/{data.total} ({rate}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Distribution by Status */}
        <div className="card">
          <h2 className="text-lg font-bold mb-6">Distribución por estado</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Aprobadas', value: stats.approved, color: 'bg-green-50 text-green-600' },
              { label: 'En revisión', value: applications.filter((a) => a.status === 'en-revision').length, color: 'bg-yellow-50 text-yellow-600' },
              { label: 'Rechazadas', value: applications.filter((a) => a.status === 'rechazada').length, color: 'bg-red-50 text-red-600' },
            ].map((item) => (
              <div key={item.label} className={`p-6 rounded-lg ${item.color} text-center`}>
                <p className="text-sm font-medium opacity-75">{item.label}</p>
                <p className="text-3xl font-bold mt-2">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="card bg-blue-50 border border-blue-200 mt-8">
          <p className="text-sm text-blue-900">
            <strong>Nota:</strong> Los gráficos avanzados (Chart.js) se pueden integrar en la siguiente fase. Actualmente se muestran estadísticas calculadas en tiempo real desde los datos en localStorage.
          </p>
        </div>
      </div>
    </Layout>
  );
}
