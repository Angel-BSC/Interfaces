import React, { useState } from 'react';
import { Upload, FileText, Trash2, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import Layout from '../../components/Layout';
import { useAuthStore, useDocumentStore } from '../../stores';

export default function StudentDocuments() {
  const user = useAuthStore((state) => state.user);
  const { documents, addDocument, deleteDocument } = useDocumentStore();
  const [dragActive, setDragActive] = useState(false);

  const studentDocs = documents.filter((d) => d.studentId === user.id);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Aprobado' };
      case 'rejected':
        return { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Rechazado' };
      case 'en-revision':
      default:
        return { color: 'bg-yellow-100 text-yellow-800', icon: AlertCircle, label: 'En revisión' };
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este documento?')) {
      deleteDocument(id);
      toast.success('Documento eliminado');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFiles(files);
    }
  };

  const handleFiles = (files) => {
    // Try to upload to backend; if it fails, fallback to local simulated storage
    const fileList = Array.from(files);
    const form = new FormData();
    fileList.forEach((f) => form.append('files', f, f.name));

    axios.post('http://localhost:4000/api/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 10000,
    }).then((res) => {
      const uploaded = res.data?.files || [];
      uploaded.forEach((f) => {
        addDocument({
          studentId: user.id,
          name: f.originalName,
          size: Math.round(f.size / 1024) + ' KB',
          type: f.mime,
          uploadedAt: new Date().toISOString(),
          url: `http://localhost:4000${f.path}`,
        });
      });
      toast.success('¡Archivos subidos correctamente!');
    }).catch((err) => {
      // Fallback: simulate local add
      fileList.forEach((file) => {
        addDocument({
          studentId: user.id,
          name: file.name,
          size: (file.size / 1024).toFixed(2) + ' KB',
          type: file.type,
        });
      });
      toast.warn('Servidor de subida no disponible - archivos guardados localmente (simulado)');
    });
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title">Mis documentos</h1>

        {/* Upload Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`card border-2 border-dashed transition ${
            dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300'
          }`}
        >
          <div className="text-center py-12">
            <div className="p-4 bg-blue-50 rounded-full inline-block mb-4">
              <Upload size={32} className="text-blue-600" />
            </div>
            <h2 className="text-xl font-bold mb-2">Sube tus documentos</h2>
            <p className="text-slate-500 mb-4">Arrastra los archivos aquí o haz clic para seleccionar</p>
            <input
              type="file"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
              id="fileInput"
            />
            <label htmlFor="fileInput" className="btn-primary inline-block cursor-pointer">
              Seleccionar archivos
            </label>
          </div>
        </div>

        {/* Documents List */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-6">Documentos cargados</h2>
          {studentDocs.length > 0 ? (
            <div className="space-y-3">
              {studentDocs.map((doc) => {
                const badge = getStatusBadge(doc.status);
                const StatusIcon = badge.icon;
                return (
                  <div key={doc.id} className="card flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="p-3 bg-slate-100 rounded-lg text-slate-600">
                        <FileText size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.size} • {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${badge.color}`}>
                        <StatusIcon size={16} />
                        {badge.label}
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(doc.id)}
                      className="ml-4 p-2 hover:bg-red-50 text-red-600 rounded-lg transition"
                      title="Eliminar documento"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="card text-center py-8 text-slate-500">
              <FileText size={48} className="mx-auto mb-2 opacity-20" />
              <p>Aún no has cargado documentos</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
