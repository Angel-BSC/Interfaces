import React, { useMemo } from 'react';
import { FileText, BookOpen, Wallet, AlertCircle } from 'lucide-react';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import ApplicationCard from '../../components/ApplicationCard';
import { useAuthStore, useApplicationStore, usePaymentStore } from '../../stores';

export default function StudentDashboard() {
  const user = useAuthStore((state) => state.user);
  const applications = useApplicationStore((state) => state.applications);
  const payments = usePaymentStore((state) => state.payments);

  const stats = useMemo(() => {
    const studentApps = applications.filter((a) => a.studentId === user.id);
    const studentPayments = payments.filter((p) => p.studentId === user.id);
    const totalAmount = studentPayments.reduce((sum, p) => sum + p.amount, 0);

    return {
      applications: studentApps.length,
      approved: studentApps.filter((a) => a.status === 'aprobada').length,
      payments: studentPayments.length,
      totalAmount,
    };
  }, [applications, payments, user.id]);

  const recentApplications = applications
    .filter((a) => a.studentId === user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  const semesterValue = user?.semester || (recentApplications.length > 0 ? recentApplications[0].semester : '—');

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">¡Bienvenido, {user?.name}!</h1>
          <p className="text-slate-500">
            {user?.email} • {new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={FileText} title="Solicitudes" value={stats.applications} color="blue" />
          <StatCard icon={AlertCircle} title="Aprobadas" value={stats.approved} color="green" />
          <StatCard icon={Wallet} title="Pagos recibidos" value={`$${stats.totalAmount}`} color="purple" />
          <StatCard icon={BookOpen} title="Semestre" value={semesterValue} color="orange" />
        </div>

        {/* Recent Applications */}
        <section>
          <h2 className="section-title">Solicitudes recientes</h2>
          {recentApplications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentApplications.map((app) => (
                <ApplicationCard key={app.id} app={app} role="student" />
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <FileText size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500">No tienes solicitudes aún. ¡Crea una nueva!</p>
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
