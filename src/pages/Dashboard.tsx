import React from 'react';
import { useLocation } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const location = useLocation();
  const title = location.pathname.split('/')[1] || 'dashboard';

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-brand-gray-dark capitalize">{title}</h2>
        <button className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded shadow-sm transition-colors font-medium">
          + Crear Nuevo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border transition-colors">
          <h3 className="text-brand-gray-light text-sm font-medium">Total Alumnos</h3>
          <p className="text-3xl font-bold text-brand-blue mt-2">1,204</p>
        </div>
        <div className="bg-surface p-6 rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border transition-colors">
          <h3 className="text-brand-gray-light text-sm font-medium">Cursos Activos</h3>
          <p className="text-3xl font-bold text-module-cursos mt-2">45</p>
        </div>
        <div className="bg-surface p-6 rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border transition-colors">
          <h3 className="text-brand-gray-light text-sm font-medium">Nuevas Matrículas</h3>
          <p className="text-3xl font-bold text-module-matricula mt-2">12</p>
        </div>
      </div>

      <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border overflow-hidden transition-colors">
        <div className="px-6 py-4 border-b border-brand-gray-border bg-brand-gray-bg flex justify-between items-center transition-colors">
          <h3 className="font-bold text-brand-gray-dark uppercase text-sm tracking-wide">Actividad Reciente</h3>
          <div className="relative">
            <input type="text" placeholder="Buscar..." className="border border-brand-gray-border rounded px-3 py-1 text-sm outline-none focus:border-brand-blue bg-surface text-brand-gray-dark transition-colors" />
          </div>
        </div>
        <div className="p-6 h-64 flex items-center justify-center text-brand-gray-light">
          Contenido principal del módulo ({title})
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
