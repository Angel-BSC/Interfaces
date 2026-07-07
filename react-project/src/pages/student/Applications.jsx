import React, { useState } from 'react';
import { Plus, AlertCircle, Info } from 'lucide-react';
import { toast } from 'react-toastify';
import Layout from '../../components/Layout';
import ApplicationCard from '../../components/ApplicationCard';
import { useAuthStore, useApplicationStore, useDocumentStore, useRequisitosStore } from '../../stores';

export default function StudentApplications() {
  const user = useAuthStore((state) => state.user);
  const { applications, addApplication, updateApplication, deleteApplication } = useApplicationStore();
  const { getStudentDocuments } = useDocumentStore();
  const { getAllHelpTypes, getRequiredDocsCount, getRequirements } = useRequisitosStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedHelpType, setSelectedHelpType] = useState('');
  const [formData, setFormData] = useState({
    program: '',
    helpType: '',
    semester: '',
    gpa: '',
    income: '',
    motivation: '',
  });

  const studentApps = applications.filter((a) => a.studentId === user.id);
  const studentDocs = getStudentDocuments(user.id) || [];
  const expectedFileName = (requirement) => `${requirement.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^a-z0-9]/g, '')}.pdf`;
  const getApprovedDocsCount = (helpType) => (
    studentDocs.filter((d) => d.helpType === helpType && d.status === 'approved').length
  );
  const totalApprovedDocsCount = studentDocs.filter((d) => d.status === 'approved').length;
  const anyPending = studentDocs.some((d) => d.status === 'en-revision');
  // derive a general step: 1 = upload, 2 = wait approval, 3 = ready to request
  let currentGeneralStep = 1;
  if (studentDocs.length === 0) currentGeneralStep = 1;
  else if (totalApprovedDocsCount === 0 && anyPending) currentGeneralStep = 2;
  else if (totalApprovedDocsCount > 0) currentGeneralStep = 3;

  const resetForm = () => {
    setFormData({
      program: '',
      helpType: '',
      semester: '',
      gpa: '',
      income: '',
      motivation: '',
    });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.program || !formData.helpType || !formData.semester || !formData.gpa || !formData.income || !formData.motivation) {
      toast.error('Completa todos los campos');
      return;
    }

    // Require documents: ensure student has uploaded required documents and they are approved before applying
    const studentDocs = getStudentDocuments(user.id) || [];
    const requiredDocsCount = getRequiredDocsCount(formData.helpType);
    const approvedCount = studentDocs.filter(d => d.helpType === formData.helpType && d.status === 'approved').length;
    if (approvedCount < requiredDocsCount) {
      toast.error(`Debes tener al menos ${requiredDocsCount} documentos aprobados para esta beca. Revisa el estado en Mis documentos.`);
      return;
    }

    if (editingId) {
      updateApplication(editingId, { ...formData, status: 'en-revision' });
      toast.success('Solicitud actualizada');
      setEditingId(null);
    } else {
      addApplication({
        ...formData,
        studentId: user.id,
        status: 'en-revision',
      });
      toast.success('¡Solicitud enviada correctamente!');
    }

    resetForm();
    setShowForm(false);
  };

  const handleEdit = (app) => {
    setFormData({
      program: app.program,
      helpType: app.helpType,
      semester: app.semester,
      gpa: app.gpa,
      income: app.income,
      motivation: app.motivation,
    });
    setEditingId(app.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta solicitud?')) {
      deleteApplication(id);
      toast.success('Solicitud eliminada');
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="section-title">Mis solicitudes</h1>
          <button
            onClick={() => {
              setShowForm(!showForm);
              resetForm();
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} /> Nueva solicitud
          </button>
        </div>

        {/* General stepper to guide the student */}
        <div className="mb-6">
          <div className="flex items-center gap-6 justify-center md:justify-start">
            {/** Step 1 */}
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentGeneralStep === 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                1
              </div>
              <div className="text-sm">
                <div className={`font-medium ${currentGeneralStep === 1 ? 'text-slate-900' : 'text-slate-600'}`}>Subir documentos</div>
              </div>
            </div>

            <div className="w-8 h-px bg-slate-200 hidden md:block" />

            {/** Step 2 */}
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentGeneralStep === 2 ? 'bg-yellow-400 text-white' : currentGeneralStep > 2 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                2
              </div>
              <div className="text-sm">
                <div className={`font-medium ${currentGeneralStep === 2 ? 'text-slate-900' : 'text-slate-600'}`}>Esperar aprobación</div>
              </div>
            </div>

            <div className="w-8 h-px bg-slate-200 hidden md:block" />

            {/** Step 3 */}
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${currentGeneralStep === 3 ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                3
              </div>
              <div className="text-sm">
                <div className={`font-medium ${currentGeneralStep === 3 ? 'text-slate-900' : 'text-slate-600'}`}>Realizar solicitud</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-6">Solicitar beca o ayuda económica</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Programa académico *</label>
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Selecciona...</option>
                    <option>Ingeniería en Sistemas</option>
                    <option>Derecho</option>
                    <option>Administración</option>
                    <option>Educación</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tipo de ayuda *</label>
                  <select
                    value={formData.helpType}
                    onChange={(e) => {
                      setFormData({ ...formData, helpType: e.target.value });
                      setSelectedHelpType(e.target.value);
                    }}
                    className="input-field"
                  >
                    <option value="">Selecciona...</option>
                    {getAllHelpTypes().map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Semestre *</label>
                  <input
                    type="number"
                    min="1"
                    max="12"
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    placeholder="Ej. 4"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Promedio *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={formData.gpa}
                    onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                    placeholder="Ej. 8.75"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Ingresos mensuales *</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.income}
                    onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                    placeholder="Ej. 250"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Justificación *</label>
                <textarea
                  value={formData.motivation}
                  onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                  placeholder="Cuéntanos por qué necesitas esta ayuda..."
                  rows="4"
                  className="input-field"
                />
              </div>

              {selectedHelpType && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Info size={20} className="text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-blue-900 mb-2">Requisitos para {selectedHelpType}:</p>
                      <ul className="space-y-1 text-sm text-blue-800">
                        {getRequirements(selectedHelpType).map((req, idx) => (
                          <li key={idx} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                            <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                            <span>{req}</span>
                            <code className="w-fit rounded border border-blue-200 bg-white px-2 py-0.5 text-xs text-blue-700">{expectedFileName(req)}</code>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-blue-600 mt-3 font-medium">
                        Necesitas {getRequiredDocsCount(selectedHelpType)} documentos aprobados
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Requirement warning: prevent submit until approved documents meet required count */}
              {selectedHelpType && (() => {
                const requiredDocsCount = getRequiredDocsCount(selectedHelpType);
                const approvedCount = studentDocs.filter(d => d.helpType === selectedHelpType && d.status === 'approved').length;
                if (approvedCount < requiredDocsCount) {
                  return (
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 p-4 rounded mb-4">
                      <div className="font-semibold">No puedes enviar la solicitud aún</div>
                      <div className="text-sm">Necesitas {requiredDocsCount} documentos aprobados para "{selectedHelpType}". Actualmente tienes {approvedCount} aprobados.</div>
                      <div className="text-sm mt-2">Ve a <a href="/student/documents" className="text-blue-600 underline">Mis documentos</a> para subir o revisar el estado.</div>
                    </div>
                  );
                }
                return null;
              })()}

              <div className="flex gap-4">
                <button type="submit" className={`btn-primary flex-1 ${selectedHelpType && getRequiredDocsCount(selectedHelpType) > getApprovedDocsCount(selectedHelpType) ? 'opacity-60 cursor-not-allowed' : ''}`} disabled={selectedHelpType && getRequiredDocsCount(selectedHelpType) > getApprovedDocsCount(selectedHelpType)}>
                  {editingId ? 'Actualizar' : 'Enviar'} solicitud
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Applications List */}
        {studentApps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentApps.map((app) => (
              <ApplicationCard
                key={app.id}
                app={app}
                onEdit={handleEdit}
                onDelete={handleDelete}
                role="student"
              />
            ))}
          </div>
        ) : (
          !showForm && (
            <div className="card text-center py-12">
              <AlertCircle size={48} className="mx-auto text-slate-300 mb-4" />
              <p className="text-slate-500 mb-4">No tienes solicitudes aún</p>
              <button onClick={() => setShowForm(true)} className="btn-primary">
                Crear primera solicitud
              </button>
            </div>
          )
        )}
      </div>
    </Layout>
  );
}
