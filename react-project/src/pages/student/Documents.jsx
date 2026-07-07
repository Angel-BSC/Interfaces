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

  const normalize = (value) => (
    value
      ? value.toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]/g, '')
      : ''
  );
  const expectedFileBase = (requirementName) => normalize(requirementName);
  const expectedFileLabel = (requirementName) => `${expectedFileBase(requirementName)}.pdf`;
  const getDocForRequirement = (helpType, requirementName) => (
    documents.find((d) => d.studentId === user.id && d.helpType === helpType && d.requirementName === requirementName)
  );
  const getProgressForHelpType = (helpType) => {
    const requirements = getRequirements(helpType);
    const docsForHelp = documents.filter((d) => d.studentId === user.id && d.helpType === helpType);
    return {
      total: requirements.length,
      approved: requirements.filter((req) => docsForHelp.some((d) => d.requirementName === req && d.status === 'approved')).length,
      pending: requirements.filter((req) => docsForHelp.some((d) => d.requirementName === req && d.status === 'en-revision')).length,
      rejected: requirements.filter((req) => docsForHelp.some((d) => d.requirementName === req && d.status === 'rejected')).length,
    };
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return { color: 'bg-green-100 text-green-800', icon: CheckCircle, label: 'Aprobado' };
      case 'rejected':
        return { color: 'bg-red-100 text-red-800', icon: XCircle, label: 'Rechazado' };
      case 'en-revision':
      default:
        return { color: 'bg-yellow-100 text-yellow-800', icon: AlertCircle, label: 'En revision' };
    }
  };

  const validateStrictFileName = (file, requirementName) => {
    if (!file) return false;
    const fileBase = normalize(file.name.replace(/\.[^/.]+$/, ''));
    const requirementBase = normalize(requirementName);
    if (fileBase !== requirementBase) {
      toast.error(`Nombre invalido. Debe llamarse "${expectedFileLabel(requirementName)}" o usar otra extension con el mismo nombre base.`);
      return false;
    }
    return true;
  };

  const handleDelete = (id) => {
    if (window.confirm('Estas seguro de que quieres eliminar este documento?')) {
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
    toast.info('Selecciona un tipo de ayuda y sube cada archivo desde su requisito para validar el nombre.');
  };

  const handleFiles = (files, extra = {}) => {
    const fileList = Array.from(files || []);
    const helpType = extra.helpType || selectedHelpType || null;

    if (!helpType || !extra.requirementName) {
      toast.error('Selecciona un tipo de ayuda y usa el boton Subir del requisito correspondiente.');
      return;
    }

    const invalidFile = fileList.find((file) => !validateStrictFileName(file, extra.requirementName));
    if (invalidFile) return;

    const form = new FormData();
    fileList.forEach((file) => form.append('files', file, file.name));

    axios.post('http://localhost:4000/api/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 10000,
    }).then((res) => {
      const uploaded = res.data?.files || [];
      uploaded.forEach((file) => {
        addDocument({
          studentId: user.id,
          name: file.originalName,
          size: `${Math.round(file.size / 1024)} KB`,
          type: file.mime,
          uploadedAt: new Date().toISOString(),
          url: `http://localhost:4000${file.path}`,
          helpType,
          requirementName: extra.requirementName,
        });
      });
      toast.success('Archivos subidos correctamente');
    }).catch(() => {
      fileList.forEach((file) => {
        addDocument({
          studentId: user.id,
          name: file.name,
          size: `${(file.size / 1024).toFixed(2)} KB`,
          type: file.type,
          helpType,
          requirementName: extra.requirementName,
        });
      });
      toast.warn('Servidor no disponible: archivos guardados localmente');
    });
  };

  const handleSingleUpload = (file, requirementName) => {
    if (!selectedHelpType) {
      toast.error('Selecciona primero el tipo de ayuda');
      return;
    }

    const already = getDocForRequirement(selectedHelpType, requirementName);
    if (already) {
      toast.error('Ya subiste un documento para este requisito. Usa Reemplazar para cambiarlo.');
      return;
    }

    if (!validateStrictFileName(file, requirementName)) return;
    handleFiles([file], { helpType: selectedHelpType, requirementName });
  };

  const handleReplace = (existing, file, requirementName) => {
    if (!file) return;
    if (!validateStrictFileName(file, requirementName)) return;
    replaceDocument(existing.id, {
      name: file.name,
      size: `${Math.round(file.size / 1024)} KB`,
      type: file.type,
    });
    toast.success('Documento reemplazado y enviado a revision');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title">Mis documentos</h1>

        <div className="card mb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div>
              <h2 className="text-lg font-semibold">Subir documentos</h2>
              <p className="text-sm text-slate-500">Selecciona el tipo de ayuda para ver los nombres exactos requeridos.</p>
            </div>
            <div className="md:col-span-2">
              <select value={selectedHelpType} onChange={(e) => setSelectedHelpType(e.target.value)} className="input-field w-full">
                <option value="">Selecciona tipo de ayuda</option>
                {getAllHelpTypes().map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {selectedHelpType ? (
            <div className="mt-6">
              {(() => {
                const progress = getProgressForHelpType(selectedHelpType);
                const percent = progress.total > 0 ? Math.round((progress.approved / progress.total) * 100) : 0;
                return (
                  <div className="mb-5 rounded-lg border border-blue-200 bg-blue-50 p-4">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="font-semibold text-blue-950">Progreso de requisitos</p>
                        <p className="text-sm text-blue-800">
                          {progress.approved} / {progress.total} aprobados
                          {progress.pending > 0 ? ` - ${progress.pending} en revision` : ''}
                          {progress.rejected > 0 ? ` - ${progress.rejected} rechazado(s)` : ''}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-blue-700">{percent}%</span>
                    </div>
                    <div className="mt-3 h-2 w-full rounded-full bg-white">
                      <div className="h-2 rounded-full bg-blue-600" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })()}

              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium">Requisitos para {selectedHelpType}</h3>
                <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  {getProgressForHelpType(selectedHelpType).approved} / {getProgressForHelpType(selectedHelpType).total} aprobados
                </span>
              </div>

              <div className="space-y-3">
                {getRequirements(selectedHelpType).map((reqName, idx) => {
                  const existing = getDocForRequirement(selectedHelpType, reqName);
                  const isApproved = existing?.status === 'approved';
                  const isRejected = existing?.status === 'rejected';
                  const isPending = existing?.status === 'en-revision';

                  return (
                    <div key={reqName} className={`p-4 border rounded-lg ${isApproved ? 'bg-green-50 border-green-200' : isRejected ? 'bg-red-50 border-red-200' : isPending ? 'bg-yellow-50 border-yellow-200' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="font-semibold">{reqName}</div>
                          <div className="text-xs text-slate-600 mt-1">
                            Nombre obligatorio: <code className="bg-white px-2 py-1 rounded border text-orange-600">{expectedFileLabel(reqName)}</code>
                            <span className="ml-1">Tambien puede ser .png, .jpg o .docx si conserva ese mismo nombre base.</span>
                          </div>
                          {existing ? (
                            <div className={`text-xs mt-2 ${isApproved ? 'text-green-700' : isRejected ? 'text-red-700' : 'text-yellow-700'}`}>
                              Archivo: {existing.name} - {existing.size} - <span className="font-medium">{isApproved ? 'Aprobado' : isRejected ? 'Rechazado' : 'En revision'}</span>
                            </div>
                          ) : (
                            <div className="text-xs text-slate-500 mt-2">Aun no subido. Renombra el archivo antes de cargarlo.</div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {!existing ? (
                          <>
                            <input type="file" id={`file-${idx}`} className="hidden" onChange={(e) => handleSingleUpload(e.target.files?.[0], reqName)} />
                            <label htmlFor={`file-${idx}`} className="btn-primary cursor-pointer">Subir</label>
                          </>
                        ) : (
                          <>
                            <button onClick={() => document.getElementById(`replace-${existing.id}`)?.click()} className="btn-secondary">
                              Reemplazar
                            </button>
                            <input id={`replace-${existing.id}`} type="file" className="hidden" onChange={(e) => handleReplace(existing, e.target.files?.[0], reqName)} />
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded">
                <p className="text-xs text-blue-800">
                  <strong>Regla estricta:</strong> cada archivo debe llamarse exactamente como indica su requisito, sin espacios, sin acentos y en minusculas. Ejemplo: "Certificado de notas" debe subirse como <code className="bg-white px-1">certificadodenotas.pdf</code>.
                </p>
              </div>
            </div>
          ) : (
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed transition ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300'} rounded p-8 text-center mt-6`}
            >
              <div className="p-2 inline-block mb-2">
                <Upload size={32} className="text-blue-600" />
              </div>
              <p className="text-slate-500">Selecciona primero un tipo de ayuda.</p>
              <p className="text-xs text-slate-400 mt-2">La subida libre esta bloqueada para evitar documentos mal nombrados.</p>
            </div>
          )}
        </div>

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
                        <p className="font-semibold text-slate-900">{doc.requirementName || doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.name} - {doc.size} - {new Date(doc.uploadedAt).toLocaleDateString()}</p>
                        {doc.helpType && <p className="text-xs text-slate-400">{doc.helpType}</p>}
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
              <p>Aun no has cargado documentos</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
