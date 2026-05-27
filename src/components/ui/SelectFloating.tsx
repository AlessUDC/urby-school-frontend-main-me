import React, { type SelectHTMLAttributes } from 'react';

interface SelectFloatingProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
}

const SelectFloating: React.FC<SelectFloatingProps> = ({ label, id, className = '', children, ...props }) => {
  return (
    <div className="relative w-full">
      <select
        id={id}
        className={`block px-4 py-3 w-full text-sm text-brand-gray-dark bg-surface rounded-xl border border-brand-gray-border appearance-none focus:outline-none focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue peer transition-all cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </select>
      <label
        htmlFor={id}
        className="absolute text-sm text-brand-gray-light duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-left inset-s-3 bg-surface px-1.5 pointer-events-none peer-focus:text-brand-blue transition-all"
      >
        {label}
      </label>
      
      {/* Custom Double Arrow Icon */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray-light pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
        </svg>
      </div>
    </div>
  );
};

export default SelectFloating;
