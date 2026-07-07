import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuthStore } from '../stores';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'El usuario es requerido';
    if (!password.trim()) newErrors.password = 'La contraseña es requerida';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const user = login(username, password);

      if (user) {
        toast.success(`¡Bienvenido, ${user.name}!`);
        navigate(user.role === 'admin' ? '/admin' : '/student');
      } else {
        toast.error('Credenciales incorrectas');
        setPassword('');
      }
    } catch (error) {
      toast.error('Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  const demoLogin = (user) => {
    setUsername(user);
    setPassword(user === 'estudiante' ? 'beca123' : 'admin123');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="card shadow-xl">
          {/* Brand */}
          <div className="text-center mb-8">
            <div className="brand-logo mx-auto mb-4"></div>
            <h1 className="text-3xl font-bold text-slate-900">Sistema Becas</h1>
            <p className="text-slate-500 mt-2">Portal de gestión de ayudas económicas</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Usuario</label>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrors({ ...errors, username: '' });
                }}
                placeholder="ej: estudiante"
                className={`input-field ${errors.username ? 'border-red-500' : ''}`}
              />
              {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Contraseña</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: '' });
                  }}
                  placeholder="••••••••"
                  className={`input-field pr-10 ${errors.password ? 'border-red-500' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full"
            >
              {isLoading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs font-semibold text-blue-900 mb-3">Credenciales de prueba:</p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => demoLogin('estudiante')}
                className="w-full text-left text-xs p-2 bg-white hover:bg-blue-100 rounded border border-blue-200 transition"
              >
                👨 Estudiante: <code className="font-mono">estudiante / beca123</code>
              </button>
              <button
                type="button"
                onClick={() => demoLogin('admin')}
                className="w-full text-left text-xs p-2 bg-white hover:bg-purple-100 rounded border border-purple-200 transition"
              >
                👔 Admin: <code className="font-mono">admin / admin123</code>
              </button>
            </div>
          </div>

          {/* Footer */}
          <p className="text-xs text-center text-slate-500 mt-6">
            Este es un prototipo funcional de frontend sin backend. Los datos se guardan en localStorage.
          </p>
        </div>
      </div>
    </div>
  );
}
