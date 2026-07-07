import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuthStore } from '../stores';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cedula, setCedula] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);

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
      let result;
      if (isRegister) {
        // register flow
        result = register({ username, password, name, email, cedula });
        if (result && result.error) {
          toast.error(result.error);
          return;
        }
        const user = result.user;
        toast.success(`Cuenta creada. ¡Bienvenido, ${user.name}!`);
        navigate(user.role === 'admin' ? '/admin' : '/student');
      } else {
        const user = login(username, password);
        if (user) {
          toast.success(`¡Bienvenido, ${user.name}!`);
          navigate(user.role === 'admin' ? '/admin' : '/student');
        } else {
          toast.error('Credenciales incorrectas');
          setPassword('');
        }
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
            {/* Register toggle */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600">{isRegister ? 'Crear una cuenta' : 'Inicia sesión'}</p>
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                className="text-xs text-blue-600 hover:underline"
              >
                {isRegister ? '¿Ya tienes cuenta? Iniciar sesión' : '¿No tienes cuenta? Registrarme'}
              </button>
            </div>

            {isRegister && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nombre completo</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field"
                    placeholder="Tu nombre completo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Cédula</label>
                  <input
                    type="text"
                    value={cedula}
                    onChange={(e) => setCedula(e.target.value)}
                    className="input-field"
                    placeholder="Cédula"
                  />
                </div>
              </>
            )}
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
              {isLoading ? (isRegister ? 'Creando cuenta...' : 'Ingresando...') : (isRegister ? 'Crear cuenta' : 'Ingresar')}
            </button>
          </form>

          {/* Demo credentials removed per user request */}
          
        </div>
      </div>
    </div>
  );
}
