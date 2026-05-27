import React, { useState, type InputHTMLAttributes, type ReactNode } from 'react';

interface InputFloatingProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  rightIcon?: ReactNode;
}

const InputFloating: React.FC<InputFloatingProps> = ({ label, id, className = '', rightIcon, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  
  const isPasswordType = props.type === 'password';
  const inputType = isPasswordType ? (showPassword ? 'text' : 'password') : props.type;

  return (
    <div className="relative w-full">
      <input
        id={id}
        className={`block px-4 py-3 w-full text-sm text-brand-gray-dark bg-surface rounded-xl border border-brand-gray-border appearance-none focus:outline-none focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue peer transition-all ${
          isPasswordType || rightIcon ? 'pr-12' : ''
        } ${className}`}
        placeholder=" "
        {...props}
        type={inputType}
      />
      <label
        htmlFor={id}
        className="absolute text-sm text-brand-gray-light duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] start-3 bg-surface px-1.5 pointer-events-none peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:bg-transparent peer-focus:scale-75 peer-focus:-translate-y-4 peer-focus:bg-surface transition-all"
      >
        {label}
      </label>

      {/* Password Toggle Icon */}
      {isPasswordType && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-light hover:text-brand-blue focus:outline-none transition-colors"
          aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
        >
          {showPassword ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          )}
        </button>
      )}

      {/* Generic Right Icon */}
      {!isPasswordType && rightIcon && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-light pointer-events-none">
          {rightIcon}
        </div>
      )}
    </div>
  );
};

export default InputFloating;
