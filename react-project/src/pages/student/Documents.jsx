import React, { useState } from 'react';
import { Upload, FileText, Trash2, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import Layout from '../../components/Layout';
import { useAuthStore, useDocumentStore, useRequisitosStore } from '../../stores';

export default function StudentDocuments() {
  const user = useAuthStore((state) => state.user);
  const { documents, addDocument, deleteDocument, replaceDocument } = useDocumentStore();
  const { getAllHelpTypes, getRequirements } = useRequisitosStore();
  const [dragActive, setDragActive] = useState(false);
  const [selectedHelpType, setSelectedHelpType] = useState('');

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

  const handleFiles = (files, extra = {}) => {
    const fileList = Array.from(files);
    const form = new FormData();
    fileList.forEach((f) => form.append('files', f, f.name));

    axios.post('http://localhost:4000/api/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 10000,
    }).then((res) => {
      const uploaded = res.data?.files || [];
      const requirementsList = extra.helpType ? getRequirements(extra.helpType) : (selectedHelpType ? getRequirements(selectedHelpType) : []);
      uploaded.forEach((f) => {
        const helpType = extra.helpType || selectedHelpType || null;
        let requirementName = extra.requirementName || null;
        if (!requirementName && helpType && requirementsList.length > 0) {
          const fname = normalize(f.originalName.replace(/\.[^/.]+$/, ''));
          for (const req of requirementsList) {
            if (normalize(req) === fname) {
              requirementName = req;
              break;
            }
          }
        }
        addDocument({
          studentId: user.id,
          name: f.originalName,
          size: Math.round(f.size / 1024) + ' KB',
          type: f.mime,
          uploadedAt: new Date().toISOString(),
          url: `http://localhost:4000${f.path}`,
          helpType,
          requirementName,
        });
      });
      toast.success('¡Archivos subidos correctamente!');
    }).catch((err) => {
      // Fallback: simulate local add with strict matching
      fileList.forEach((file) => {
        let reqName = extra.requirementName || null;
        const helpType = extra.helpType || selectedHelpType || null;
        if (!reqName && helpType) {
          const requirementsList = getRequirements(helpType);
          const fname = normalize(file.name.replace(/\.[^/.]+$/, ''));
          for (const req of requirementsList) {
            if (normalize(req) === fname) {
              reqName = req;
              break;
            }
          }
        }
        addDocument({
          studentId: user.id,
          name: file.name,
          size: (file.size / 1024).toFixed(2) + ' KB',
          type: file.type,
          helpType: helpType,
          requirementName: reqName,
        });
      });
      toast.warn('Servidor no disponible - archivos guardados localmente');
    });
  };

  // Upload a single file for a specific requirement with strict validation
  const handleSingleUpload = (file, requirementName) => {
    if (!selectedHelpType) {
      toast.error('Selecciona primero el tipo de ayuda');
      return;
    }
    // Check for duplicate
    const already = documents.find(d => d.studentId === user.id && d.helpType === selectedHelpType && d.requirementName === requirementName);
    if (already) {
      toast.error('Ya has subido un documento para este requisito. Usa "Reemplazar" para cambiar el archivo.');
      return;
    }
    // Validate filename exactly matches requirement (normalized)
    const fname = normalize(file.name.replace(/\.[^/.]+$/, ''));
    const reqn = normalize(requirementName);
    if (fname !== reqn) {
      toast.error(`Nombre de archivo inválido. 
Debe ser exactamente: "${requirementName}.*"
Sin acentos, minúsculas. 
Tu archivo: "${file.name}"`);
      return;
    }
    // Upload
    handleFiles([file], { helpType: selectedHelpType, requirementName });
  };

  const normalize = (s) => s ? s.toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]/g, '') : '';

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title">Mis documentos</h1>

        {/* Upload Area */}
        <div className="card mb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div>
              <h2 className="text-lg font-semibold">Subir documentos</h2>
              <p className="text-sm text-slate-500">Selecciona el tipo de ayuda para ver los requisitos específicos</p>
            </div>
            <div className="md:col-span-2">
              <select value={selectedHelpType} onChange={(e) => setSelectedHelpType(e.target.value)} className="input-field w-full">
                <option value="">Selecciona tipo de ayuda (opcional)</option>
                {getAllHelpTypes().map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {/* If a helpType is selected, show per-requirement upload slots */}
          {selectedHelpType ? (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium">Requisitos para {selectedHelpType}</h3>
                <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  {getRequirements(selectedHelpType).filter(r => documents.some(d => d.studentId === user.id && d.helpType === selectedHelpType && d.requirementName === r && d.status === 'approved')).length} / {getRequirements(selectedHelpType).length} aprobados
                </span>
              </div>
              <div className="space-y-3">
                {getRequirements(selectedHelpType).map((reqName, idx) => {
                  const existing = documents.find(d => d.studentId === user.id && d.helpType === selectedHelpType && d.requirementName === reqName);
                  const isApproved = existing?.status === 'approved';
                  const isRejected = existing?.status === 'rejected';
                  const isPending = existing?.status === 'en-revision';
                  return (
                    <div key={idx} className={`p-4 border rounded-lg ${isApproved ? 'bg-green-50 border-green-200' : isRejected ? 'bg-red-50 border-red-200' : isPending ? 'bg-yellow-50 border-yellow-200' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="font-semibold">{reqName}</div>
                          <div className="text-xs text-slate-600 mt-1">
                            Formato esperado del nombre: <code className="bg-white px-2 py-1 rounded border text-orange-600">{reqName.toLowerCase()}</code> o similar
                          </div>
                          {existing && (
                            <div className={`text-xs mt-2 ${isApproved ? 'text-green-700' : isRejected ? 'text-red-700' : 'text-yellow-700'}`}>
                              📄 {existing.name} • {existing.size} • <span className="font-medium">{isApproved ? '✓ Aprobado' : isRejected ? '✗ Rechazado' : '⏳ En revisión'}</span>
                            </div>
                          )}
                          {!existing && <div className="text-xs text-slate-500 mt-2">Aún no subido</div>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {!existing ? (
                          <>
                            <input type="file" id={`file-${idx}`} className="hidden" onChange={(e) => { if (e.target.files[0]) handleSingleUpload(e.target.files[0], reqName); }} />
                            <label htmlFor={`file-${idx}`} className="btn-primary cursor-pointer">Subir</label>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => document.getElementById(`replace-${existing.id}`)?.click()}
                              className="btn-secondary"
                            >
                              Reemplazar
                            </button>
                            <input id={`replace-${existing.id}`} type="file" className="hidden" onChange={(e) => {
                              const file = e.target.files[0];
                              if (!file) return;
                              const fname = normalize(file.name.replace(/\.[^/.]+$/, ''));
                              const reqn = normalize(reqName);
                              if (fname !== reqn) {
                                toast.error(`Nombre inválido. El archivo debe llamarse exactamente: "${reqName}.*" (sin acentos, minúsculas). Tienes: "${file.name}"`);
                                return;
                              }
                              const reader = new FileReader();
                              reader.onload = () => {
                                const sizeStr = Math.round(file.size / 1024) + ' KB';
                                replaceDocument(existing.id, { name: file.name, size: sizeStr, type: file.type });
                                toast.success('Documento reemplazado y enviado a revisión');
                              };
                              reader.readAsArrayBuffer(file);
                            }} />
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
                <p className="text-xs text-blue-800">
                  <strong>💡 Reglas de nombre:</strong> Cada archivo debe tener un nombre que coincida exactamente (sin acentos ni espacios) con su requisito. Por ejemplo: si necesitas "Certificado de notas", el archivo debe llamarse <code className="bg-white px-1">certificadodenotas.pdf</code> o similar.
                </p>
              </div>
            </div>
          ) : (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed transition ${
                dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300'
              } rounded p-8 text-center mt-6`}
            >
              <div className="p-2 inline-block mb-2">
                <Upload size={32} className="text-blue-600" />
              </div>
              <p className="text-slate-500">Arrastra los archivos aquí o haz clic para seleccionar</p>
              <p className="text-xs text-slate-400 mt-2">Selecciona primero un tipo de ayuda para subidas guiadas con validación automática</p>
              <input
                type="file"
                multiple
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
                id="fileInput"
              />
              <label htmlFor="fileInput" className="btn-primary inline-block cursor-pointer mt-4">Seleccionar archivos</label>
            </div>
          )}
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
