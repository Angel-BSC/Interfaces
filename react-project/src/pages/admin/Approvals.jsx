import React, { useState, useMemo } from 'react';
import { Search, Check, X, Eye } from 'lucide-react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import { useApplicationStore, useDocumentStore, useRequisitosStore } from '../../stores';

export default function AdminApprovals() {
  const { applications, updateApplication } = useApplicationStore();
  const [selectedApp, setSelectedApp] = useState(null);
  const [filters, setFilters] = useState({
    program: '',
    helpType: '',
    status: '',
    search: '',
  });

  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const matchesProgram = !filters.program || app.program === filters.program;
      const matchesHelpType = !filters.helpType || app.helpType === filters.helpType;
      const matchesStatus = !filters.status || app.status === filters.status;
      const matchesSearch =
        !filters.search ||
        app.helpType.toLowerCase().includes(filters.search.toLowerCase()) ||
        app.program.toLowerCase().includes(filters.search.toLowerCase());

      return matchesProgram && matchesHelpType && matchesStatus && matchesSearch;
    });
  }, [applications, filters]);

  const handleApprove = (id) => {
    updateApplication(id, { status: 'aprobada' });
    toast.success('Solicitud aprobada');
  };

  const handleReject = (id) => {
    updateApplication(id, { status: 'rechazada' });
    toast.error('Solicitud rechazada');
  };

  const getStudentName = (studentId) => {
    const names = { 1: 'Juan Pérez' };
    return names[studentId] || `Estudiante ${studentId}`;
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        <h1 className="section-title">Aprobación de solicitudes</h1>

        {/* Filters */}
        <div className="card mb-8">
          <h2 className="text-lg font-bold mb-6">Filtros de búsqueda</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Programa</label>
              <select
                value={filters.program}
                onChange={(e) => setFilters({ ...filters, program: e.target.value })}
                className="input-field"
              >
                <option value="">Todos</option>
                <option>Ingeniería en Sistemas</option>
                <option>Derecho</option>
                <option>Administración</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tipo de ayuda</label>
              <select
                value={filters.helpType}
                onChange={(e) => setFilters({ ...filters, helpType: e.target.value })}
                className="input-field"
              >
                <option value="">Todos</option>
                <option>Beca completa</option>
                <option>Beca parcial</option>
                <option>Apoyo alimentario</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Estado</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="input-field"
              >
                <option value="">Todos</option>
                <option value="en-revision">En revisión</option>
                <option value="aprobada">Aprobada</option>
                <option value="rechazada">Rechazada</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Búsqueda</label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  placeholder="Buscar..."
                  className="input-field pl-10"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div className="card">
          <h2 className="text-lg font-bold mb-6">Solicitudes ({filteredApps.length})</h2>
          {filteredApps.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Tipo</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Programa</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Promedio</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Fecha</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Estado</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApps.map((app) => (
                    <tr key={app.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-slate-900">{app.helpType}</td>
                      <td className="py-3 px-4 text-slate-600">{app.program}</td>
                      <td className="py-3 px-4 font-semibold">{app.gpa}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`status-badge ${
                            app.status === 'aprobada'
                              ? 'status-approved'
                              : app.status === 'rechazada'
                              ? 'status-rejected'
                              : 'status-pending'
                          }`}
                        >
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded transition font-medium text-sm"
                          title="Ver detalles"
                        >
                          <Eye size={16} className="inline mr-1" /> Ver
                        </button>
                        {app.status === 'en-revision' && (
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => handleApprove(app.id)}
                              className="p-1 bg-green-50 text-green-600 hover:bg-green-100 rounded transition"
                              title="Aprobar"
                            >
                              <Check size={16} />
                            </button>
                            <button
                              onClick={() => handleReject(app.id)}
                              className="p-1 bg-red-50 text-red-600 hover:bg-red-100 rounded transition"
                              title="Rechazar"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              <p>No hay solicitudes que coincidan con los filtros</p>
            </div>
          )}
        </div>

        {/* Detail Modal */}
        {selectedApp && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b sticky top-0 bg-white">
                <h2 className="text-2xl font-bold">Detalles de solicitud</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">Estudiante</p>
                    <p className="font-semibold text-lg">{getStudentName(selectedApp.studentId)}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">ID Alumno</p>
                    <p className="font-semibold text-lg">{selectedApp.studentId}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">Programa</p>
                    <p className="font-semibold">{selectedApp.program}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">Tipo de ayuda</p>
                    <p className="font-semibold">{selectedApp.helpType}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">Promedio</p>
                    <p className="font-semibold">{selectedApp.gpa}/10</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">Semestre</p>
                    <p className="font-semibold">{selectedApp.semester}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">Ingresos mensuales</p>
                    <p className="font-semibold">${selectedApp.income}</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded">
                    <p className="text-xs text-slate-500 uppercase">Fecha solicitud</p>
                    <p className="font-semibold">{new Date(selectedApp.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="bg-blue-50 p-4 rounded border border-blue-200">
                  <p className="text-xs text-slate-500 uppercase mb-2">Justificación</p>
                  <p className="text-slate-700 leading-relaxed">{selectedApp.motivation}</p>
                </div>
                <div className="bg-slate-100 p-4 rounded">
                  <p className="text-xs text-slate-500 uppercase mb-2">Estado actual</p>
                  <span className={`status-badge ${
                    selectedApp.status === 'aprobada'
                      ? 'status-approved'
                      : selectedApp.status === 'rechazada'
                      ? 'status-rejected'
                      : 'status-pending'
                  }`}>{selectedApp.status.charAt(0).toUpperCase() + selectedApp.status.slice(1)}</span>
                </div>

                {/* Documents for this application */}
                <div className="bg-white p-4 rounded border">
                  <p className="text-xs text-slate-500 uppercase mb-3">Documentos asociados</p>
                  <DocumentsList studentId={selectedApp.studentId} helpType={selectedApp.helpType} />
                </div>
              </div>
              <div className="p-6 border-t sticky bottom-0 bg-white flex gap-3">
                {selectedApp.status === 'en-revision' && (
                  <>
                    <button
                      onClick={() => {
                        handleApprove(selectedApp.id);
                        setSelectedApp(null);
                      }}
                      className="btn-primary flex-1"
                    >
                      ✓ Aprobar
                    </button>
                    <button
                      onClick={() => {
                        handleReject(selectedApp.id);
                        setSelectedApp(null);
                      }}
                      className="btn-danger flex-1"
                    >
                      ✕ Rechazar
                    </button>
                  </>
                )}
                <button
                  onClick={() => setSelectedApp(null)}
                  className="btn-secondary flex-1"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

function DocumentsList({ studentId, helpType }) {
  const { documents, updateDocumentStatus } = useDocumentStore();
  const { applications, updateApplication } = useApplicationStore();
  const { getRequirements } = useRequisitosStore();

  const docs = documents.filter(d => d.studentId === studentId && d.helpType === helpType);
  if (!docs || docs.length === 0) {
    return <p className="text-sm text-slate-500">No hay documentos asociados a esta solicitud.</p>;
  }

  const requirements = getRequirements(helpType || '');

  const getStudentName = (id) => {
    const names = { 1: 'Juan Pérez' };
    return names[id] || `Estudiante ${id}`;
  };

  const checkAndApproveApplications = () => {
    if (!requirements || requirements.length === 0) return;
    // for this student and helpType, check if all required names have an approved document
    const approvedNames = docs.filter(d => d.status === 'approved').map(d => d.requirementName).filter(Boolean);
    const allApproved = requirements.every(r => approvedNames.includes(r));
    if (allApproved) {
      const apps = applications.filter(a => a.studentId === studentId && a.helpType === helpType && a.status === 'en-revision');
      apps.forEach(app => {
        updateApplication(app.id, { status: 'aprobada' });
        toast.success(`Solicitud ${app.id} aprobada automáticamente (todos los requisitos aprobados)`);
      });
    }
  };

  const handleApprove = (docId) => {
    updateDocumentStatus(docId, 'approved');
    // After updating, re-evaluate applications
    setTimeout(checkAndApproveApplications, 50);
  };

  const handleReject = (docId) => {
    updateDocumentStatus(docId, 'rejected');
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between p-3 border rounded bg-slate-50">
        <div>
          <div className="text-xs text-slate-500">Solicitante</div>
          <div className="font-medium">{getStudentName(studentId)}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Tipo de ayuda</div>
          <div className="font-medium">{helpType}</div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Requisitos</div>
          <div className="font-medium">{requirements ? requirements.length : 0}</div>
        </div>
      </div>
      {docs.map((d) => (
        <div key={d.id} className="flex items-center justify-between p-3 border rounded">
          <div>
            <div className="font-medium">{d.requirementName || 'Documento'}</div>
            <div className="text-xs text-slate-500">{d.name} • {d.size}</div>
            <div className="text-xs text-slate-400">Subido: {new Date(d.uploadedAt || Date.now()).toLocaleString()}</div>
            <div className="text-xs text-slate-400">Subido por: {getStudentName(d.studentId)} • Tipo: {d.helpType}</div>
          </div>
          <div className="flex items-center gap-2">
            <a href={d.url || '#'} target="_blank" rel="noreferrer" className="text-blue-600 text-sm underline">Ver</a>
            {d.status !== 'approved' && (
              <button onClick={() => handleApprove(d.id)} className="p-1 bg-green-50 text-green-600 rounded">Aprobar</button>
            )}
            {d.status !== 'rejected' && (
              <button onClick={() => handleReject(d.id)} className="p-1 bg-red-50 text-red-600 rounded">Rechazar</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
