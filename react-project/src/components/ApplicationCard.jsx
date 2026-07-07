import React from 'react';
import { Trash2, Edit2 } from 'lucide-react';

export default function ApplicationCard({ app, onEdit, onDelete, role = 'student' }) {
  const statusColors = {
    'en-revision': 'status-pending',
    'aprobada': 'status-approved',
    'rechazada': 'status-rejected',
  };

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900">{app.helpType}</h3>
          <p className="text-sm text-slate-500">{app.program}</p>
        </div>
        <span className={`status-badge ${statusColors[app.status] || 'status-pending'}`}>
          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-slate-500">Promedio</p>
          <p className="font-semibold text-slate-900">{app.gpa}</p>
        </div>
        <div>
          <p className="text-slate-500">Semestre</p>
          <p className="font-semibold text-slate-900">{app.semester}</p>
        </div>
        <div>
          <p className="text-slate-500">Ingresos</p>
          <p className="font-semibold text-slate-900">${app.income}</p>
        </div>
        <div>
          <p className="text-slate-500">Fecha</p>
          <p className="font-semibold text-slate-900">{new Date(app.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      {role === 'student' && (
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(app)}
            className="btn-secondary flex-1 flex items-center justify-center gap-2"
          >
            <Edit2 size={16} /> Editar
          </button>
          <button
            onClick={() => onDelete(app.id)}
            className="btn-danger flex items-center justify-center gap-2"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
