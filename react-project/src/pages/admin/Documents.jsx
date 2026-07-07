import React from 'react';
import Layout from '../../components/Layout';
import { useDocumentStore, useAuthStore } from '../../stores';
import { Check, X } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AdminDocuments() {
  const { getAllDocuments, updateDocumentStatus } = useDocumentStore();
  const docs = getAllDocuments();

  const handleApprove = (id) => {
    updateDocumentStatus(id, 'approved');
    toast.success('Documento aprobado');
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
          <div className="space-y-4">
            {docs.map((d) => (
              <div key={d.id} className="card flex items-center justify-between">
                <div>
                  <p className="font-semibold">{d.name}</p>
                  <p className="text-sm text-slate-500">Alumno ID: {d.studentId} • {d.size} • {new Date(d.uploadedAt).toLocaleString()}</p>
                  {d.url && (
                    <p className="mt-1"><a href={d.url} target="_blank" rel="noreferrer" className="text-blue-600">Ver archivo</a></p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm ${d.status === 'approved' ? 'bg-green-100 text-green-800' : d.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{d.status}</span>
                  <button onClick={() => handleApprove(d.id)} className="btn-primary flex items-center gap-2"><Check size={16}/> Aprobar</button>
                  <button onClick={() => handleReject(d.id)} className="btn-danger flex items-center gap-2"><X size={16}/> Rechazar</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
