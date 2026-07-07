import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Home, FileText, Users, BarChart3, Settings, Bell, Wallet, User, DollarSign } from 'lucide-react';
import { useAuthStore } from '../stores';

const STUDENT_MENU = [
  { label: 'Inicio', icon: Home, href: '/student' },
  { label: 'Solicitudes', icon: FileText, href: '/student/applications' },
  { label: 'Documentos', icon: Users, href: '/student/documents' },
  { label: 'Pagos', icon: Wallet, href: '/student/payments' },
  { label: 'Perfil', icon: User, href: '/student/profile' },
];

const ADMIN_MENU = [
  { label: 'Inicio', icon: Home, href: '/admin' },
  { label: 'Aprobaciones', icon: FileText, href: '/admin/approvals' },
  { label: 'Documentos', icon: FileText, href: '/admin/documents' },
  { label: 'Desembolsos', icon: DollarSign, href: '/admin/disbursements' },
  { label: 'Convocatorias', icon: Bell, href: '/admin/convocatorias' },
  { label: 'Requisitos', icon: Settings, href: '/admin/requisitos' },
  { label: 'Reportes', icon: BarChart3, href: '/admin/reports' },
];

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useAuthStore();
  const location = useLocation();
  const menu = user?.role === 'admin' ? ADMIN_MENU : STUDENT_MENU;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 w-64 h-screen bg-slate-900 text-white flex flex-col z-50 transform transition-transform md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h2 className="font-bold">{user?.role === 'admin' ? 'Admin' : 'Estudiante'}</h2>
          <button onClick={onClose} className="md:hidden hover:bg-slate-800 p-1 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menu.map(({ label, icon: Icon, href }) => (
            <Link
              key={href}
              to={href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition ${
                location.pathname === href || location.pathname.startsWith(href + '/')
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon size={20} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="text-xs text-slate-400 text-center">
            <p>{user?.name}</p>
            <p className="text-slate-500">{user?.email}</p>
          </div>
        </div>
      </aside>
    </>
  );
}
