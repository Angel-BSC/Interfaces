import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { useAuthStore } from '../stores';

export default function Navbar({ toggleSidebar }) {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-3">
          <div className="brand-logo">
            <img src="/uleam-logo.svg" alt="Logo ULEAM" />
          </div>
          <div>
            <h1 className="font-bold text-lg">Sistema de Becas ULEAM</h1>
            <p className="text-xs text-slate-500">Gestion de ayudas economicas</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600 hidden sm:inline">{user?.name}</span>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-medium transition"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Salir</span>
        </button>
      </div>
    </nav>
  );
}
