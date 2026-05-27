import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputFloating from '../components/ui/InputFloating';
import { useTheme } from '../context/ThemeContext';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app we'd validate credentials here.
    if (username && password) {
      // Set session for persistency
      localStorage.setItem('avp_session', 'active');
      navigate('/');
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
    >
      {/* Dark overlay to make the login card stand out */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      {/* Theme Toggle Floating Button */}
      <button 
        onClick={toggleTheme}
        className="absolute top-6 right-6 p-2 rounded-full bg-surface text-brand-gray-dark shadow-lg hover:bg-brand-gray-bg transition-colors z-20 focus:outline-none"
        title={theme === 'light' ? 'Activar Modo Oscuro' : 'Activar Modo Claro'}
      >
        {theme === 'light' ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
          </svg>
        )}
      </button>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-surface rounded-lg shadow-2xl p-8 overflow-hidden transition-colors">
        {/* Animated Top Border */}
        <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-brand-blue to-transparent bg-[length:200%_auto] animate-border-flow"></div>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-brand-gray-dark tracking-wide flex justify-center items-center">
            AULA VIRTUAL <span className="text-module-cursos ml-1">PRO</span>
          </h1>
          <p className="text-brand-gray-light mt-2 text-sm">Ingresa a tu cuenta para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <InputFloating
            id="username"
            type="text"
            label="Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <InputFloating
            id="password"
            type="password"
            label="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 text-brand-gray-light cursor-pointer">
              <input type="checkbox" className="rounded border-brand-gray-border text-brand-blue focus:ring-brand-blue" />
              <span>Recordarme</span>
            </label>
            <button 
              type="button" 
              onClick={() => navigate('/forgot-password')} 
              className="text-brand-blue hover:underline font-medium focus:outline-none"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors shadow-md"
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
