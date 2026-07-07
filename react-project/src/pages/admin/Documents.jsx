import React from 'react';
import Layout from '../../components/Layout';
import { useDocumentStore, useAuthStore, useApplicationStore, useRequisitosStore } from '../../stores';
import { Check, X, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AdminDocuments() {
  const { getAllDocuments, updateDocumentStatus, deleteDocument } = useDocumentStore();
  const docs = getAllDocuments();
  const { users } = useAuthStore();

  // Group documents by studentId -> helpType
  const grouped = docs.reduce((acc, d) => {
    const sid = d.studentId || 'unknown';
    if (!acc[sid]) acc[sid] = {};
    const ht = d.helpType || 'Sin tipo';
    if (!acc[sid][ht]) acc[sid][ht] = [];
    acc[sid][ht].push(d);
    return acc;
  }, {});

  const { applications, updateApplication } = useApplicationStore();
  const { getRequirements } = useRequisitosStore();

  const handleApprove = (id) => {
    updateDocumentStatus(id, 'approved');
    toast.success('Documento aprobado');
    // After approving, check if for that student/helpType all required docs are approved
    const doc = docs.find(d => d.id === id);
    if (doc) {
      setTimeout(() => {
        const studentDocs = getAllDocuments().filter(d => d.studentId === doc.studentId && d.helpType === doc.helpType);
        const requirements = getRequirements(doc.helpType || '');
        const approvedNames = studentDocs.filter(d => d.status === 'approved').map(d => d.requirementName).filter(Boolean);
        const allApproved = requirements.length > 0 && requirements.every(r => approvedNames.includes(r));
        if (allApproved) {
          const apps = applications.filter(a => a.studentId === doc.studentId && a.helpType === doc.helpType && a.status === 'en-revision');
          apps.forEach(app => updateApplication(app.id, { status: 'aprobada' }));
          toast.success(`Solicitud(s) de ${doc.studentId} para ${doc.helpType} aprobadas automáticamente`);
        }
      }, 50);
    }
  };

  const handleReject = (id) => {
    updateDocumentStatus(id, 'rejected');
    toast.error('Documento rechazado');
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h1 className="section-title">Revisión de documentos</h1>
        {docs.length === 0 ? (
          <div className="card text-center py-8">No hay documentos para revisar.</div>
        ) : (
          <div className="space-y-6">
            {Object.keys(grouped).map((studentId) => {
              const student = users.find(u => u.id === Number(studentId)) || { name: `Estudiante ${studentId}` };
              return (
                <div key={studentId} className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded border">
                    <div className="font-semibold">{student.name}</div>
                    <div className="text-sm text-slate-500">Alumno ID: {studentId}</div>
                  </div>
                  {Object.keys(grouped[studentId]).map((helpType) => {
                    const docsForType = grouped[studentId][helpType];
                    const required = getRequirements(helpType || '').length;
                    const approvedCount = docsForType.filter(d => d.status === 'approved').length;
                    return (
                      <div key={helpType} className="p-4 border rounded">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <div className="font-semibold">{helpType}</div>
                            <div className="text-sm text-slate-500">Requisitos: {required} • Aprobados: {approvedCount}</div>
                          </div>
                          <div>
                            {docsForType.some(dd => dd.status === 'rejected') && (
                              <button
                                onClick={() => {
                                  docsForType.filter(dd => dd.status === 'rejected').forEach(dd => deleteDocument(dd.id));
                                  toast.info('Registros rechazados eliminados para este tipo de ayuda');
                                }}
                                className="btn-secondary"
                              >Eliminar rechazados</button>
                            )}
                          </div>
                        </div>
                        <div className="space-y-3">
                          {docsForType.map(d => (
                            <div key={d.id} className="flex items-center justify-between p-3 bg-white rounded shadow-sm">
                              <div>
                                <div className="font-medium">{d.requirementName || d.name}</div>
                                <div className="text-xs text-slate-500">Archivo: {d.name} • {d.size}</div>
                                <div className="text-xs text-slate-400">Subido: {new Date(d.uploadedAt).toLocaleString()} • Por: {student.name}</div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className={`px-3 py-1 rounded-full text-sm ${d.status === 'approved' ? 'bg-green-100 text-green-800' : d.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{d.status}</span>
                                {d.url && <a href={d.url} target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline">Ver</a>}
                                {d.status === 'en-revision' && (
                                  <>
                                    <button onClick={() => handleApprove(d.id)} className="btn-primary flex items-center gap-2"><Check size={16}/> Aprobar</button>
                                    <button onClick={() => handleReject(d.id)} className="btn-danger flex items-center gap-2"><X size={16}/> Rechazar</button>
                                  </>
                                )}
                                <button onClick={() => { deleteDocument(d.id); toast.info('Registro de documento eliminado'); }} className="btn-secondary flex items-center gap-2"><Trash2 size={16}/> Eliminar</button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
