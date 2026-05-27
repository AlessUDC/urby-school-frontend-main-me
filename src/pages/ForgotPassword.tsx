import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputFloating from '../components/ui/InputFloating';
import { useTheme } from '../context/ThemeContext';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Simulamos el envío del correo
      setIsSubmitted(true);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
    >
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

      <div className="relative z-10 w-full max-w-md bg-surface rounded-lg shadow-2xl p-8 overflow-hidden transition-colors">
        {/* Animated Top Border */}
        <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-module-cursos to-transparent bg-[length:200%_auto] animate-border-flow"></div>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-brand-gray-dark tracking-wide flex justify-center items-center">
            AULA VIRTUAL <span className="text-module-cursos ml-1">PRO</span>
          </h1>
          <p className="text-brand-gray-light mt-2 text-sm">Recupera el acceso a tu cuenta</p>
        </div>

        {isSubmitted ? (
          <div className="text-center space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-module-matricula/20 text-module-matricula rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-brand-gray-dark">¡Enlace Enviado!</h2>
            <p className="text-brand-gray-light text-sm">
              Hemos enviado las instrucciones a <strong>{email}</strong>. Por favor, revisa tu bandeja de entrada o spam.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="w-full mt-4 bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors shadow-md"
            >
              Volver al Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <p className="text-sm text-brand-gray-dark text-center mb-6">
              Ingresa el email asociado a tu cuenta y te enviaremos un enlace para restablecer tu contraseña.
            </p>

            <InputFloating
              id="email"
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button
              type="submit"
              className="w-full bg-brand-blue hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors shadow-md"
            >
              Enviar
            </button>

            <div className="text-center mt-4 pt-4 border-t border-brand-gray-border/50">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-brand-gray-light hover:text-brand-blue text-sm font-medium transition-colors"
              >
                ← Volver al inicio de sesión
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
