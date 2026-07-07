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

  const isValidEcuadorianCedula = (value) => {
    const digits = value.replace(/\D/g, '');
    if (!/^\d{10}$/.test(digits)) return false;

    const province = Number(digits.slice(0, 2));
    const thirdDigit = Number(digits[2]);
    if (province < 1 || province > 24 || thirdDigit > 5) return false;

    const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    const sum = coefficients.reduce((total, coefficient, index) => {
      let result = Number(digits[index]) * coefficient;
      if (result >= 10) result -= 9;
      return total + result;
    }, 0);

    const verifier = (10 - (sum % 10)) % 10;
    return verifier === Number(digits[9]);
  };

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'El usuario es requerido';
    if (!password.trim()) newErrors.password = 'La contrasena es requerida';

    if (isRegister) {
      if (!name.trim()) newErrors.name = 'El nombre completo es requerido';
      if (!email.trim()) newErrors.email = 'El email es requerido';
      if (!cedula.trim()) newErrors.cedula = 'La cedula es requerida';
      else if (!isValidEcuadorianCedula(cedula)) newErrors.cedula = 'Ingresa una cedula ecuatoriana valida de 10 digitos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (isRegister) {
        const result = register({ username, password, name, email, cedula });
        if (result?.error) {
          toast.error(result.error);
          return;
        }

        const user = result.user;
        toast.success(`Cuenta creada. Bienvenido, ${user.name}!`);
        navigate(user.role === 'admin' ? '/admin' : '/student');
        return;
      }

      const user = login(username, password);
      if (user) {
        toast.success(`Bienvenido, ${user.name}!`);
        navigate(user.role === 'admin' ? '/admin' : '/student');
      } else {
        toast.error('Credenciales incorrectas');
        setPassword('');
      }
    } catch (error) {
      toast.error('Error al iniciar sesion');
    } finally {
      setIsLoading(false);
    }
  };

  const clearRegisterErrors = (field) => {
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="card shadow-xl">
          <div className="text-center mb-8">
            <div className="brand-logo mx-auto mb-4">
              <img src="/uleam-logo.svg" alt="Logo ULEAM" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">Sistema de Becas ULEAM</h1>
            <p className="text-slate-500 mt-2">Portal de gestion de ayudas economicas</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600">{isRegister ? 'Crear una cuenta' : 'Inicia sesion'}</p>
              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setErrors({});
                }}
                className="text-xs text-blue-600 hover:underline"
              >
                {isRegister ? 'Ya tienes cuenta? Iniciar sesion' : 'No tienes cuenta? Registrarme'}
              </button>
            </div>

            {isRegister && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nombre completo</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearRegisterErrors('name');
                    }}
                    className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Tu nombre completo"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearRegisterErrors('email');
                    }}
                    className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                    placeholder="tu@email.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Cedula</label>
                  <input
                    type="text"
                    value={cedula}
                    onChange={(e) => {
                      setCedula(e.target.value.replace(/\D/g, '').slice(0, 10));
                      clearRegisterErrors('cedula');
                    }}
                    className={`input-field ${errors.cedula ? 'border-red-500' : ''}`}
                    placeholder="Ej. 1300000000"
                    inputMode="numeric"
                    maxLength={10}
                  />
                  {errors.cedula && <p className="text-red-500 text-xs mt-1">{errors.cedula}</p>}
                  <p className="text-xs text-slate-500 mt-1">Debe tener 10 digitos y pasar la validacion de cedula ecuatoriana.</p>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Usuario</label>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  clearRegisterErrors('username');
                }}
                placeholder="ej: estudiante"
                className={`input-field ${errors.username ? 'border-red-500' : ''}`}
              />
              {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Contrasena</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearRegisterErrors('password');
                  }}
                  placeholder="********"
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

            <button type="submit" disabled={isLoading} className="btn-primary w-full">
              {isLoading ? (isRegister ? 'Creando cuenta...' : 'Ingresando...') : (isRegister ? 'Crear cuenta' : 'Ingresar')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
