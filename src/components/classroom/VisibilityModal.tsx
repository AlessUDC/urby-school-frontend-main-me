import React from 'react';
import Modal from '../ui/Modal';
import { useTenant } from '../../context/TenantContext';
import { useTheme } from '../../context/ThemeContext';

interface VisibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  visibilityModalTarget: {
    type: 'unit' | 'week' | 'material' | 'task' | 'exam';
    title: string;
    id?: string;
  } | null;
  visibilityOption: 'visible' | 'hidden' | 'scheduled';
  setVisibilityOption: (option: 'visible' | 'hidden' | 'scheduled') => void;
  tempPublishDate: string;
  setTempPublishDate: (date: string) => void;
  onSave: (e: React.FormEvent) => void;
}

const VisibilityModal: React.FC<VisibilityModalProps> = ({
  isOpen,
  onClose,
  visibilityModalTarget,
  visibilityOption,
  setVisibilityOption,
  tempPublishDate,
  setTempPublishDate,
  onSave,
}) => {
  const { tenantInfo } = useTenant();
  if (!visibilityModalTarget) return null;

  const { theme } = useTheme();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Configurar Visibilidad">
      <form onSubmit={onSave} className="space-y-6">
        <div className="bg-brand-gray-bg/30 p-4 rounded-xl border border-brand-gray-border/60">
          <span className="text-[10px] uppercase font-bold tracking-wider text-brand-gray-light">Elemento a editar</span>
          <div className="flex items-center justify-between mt-1">
            <p className="text-sm font-bold text-brand-gray-dark">{visibilityModalTarget.title}</p>
            <span className="text-[10px] bg-brand-blue/10 text-brand-blue px-2.5 py-0.5 rounded-lg font-bold uppercase tracking-wider">
              {visibilityModalTarget.type === 'unit'
                ? (tenantInfo.periodType === 'trimestre' ? 'Trimestre' : 'Bimestre')
                : visibilityModalTarget.type === 'week'
                ? 'Semana'
                : visibilityModalTarget.type === 'material'
                ? 'Recurso'
                : 'Tarea'}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider">Estado de publicación</label>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Visible Option */}
            <button
              type="button"
              onClick={() => setVisibilityOption('visible')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all text-center gap-2 outline-none focus:ring-4 focus:ring-brand-blue/15 ${
                visibilityOption === 'visible'
                  ? `border-brand-blue ${theme === "dark" ? 'bg-gray-50/10' : 'bg-blue-50/90'} text-brand-blue shadow-sm`
                  : 'border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg/40'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-bold">Visible</span>
              <span className="text-[10px] text-brand-gray-light">Disponible de inmediato</span>
            </button>

            {/* Hidden Option */}
            <button
              type="button"
              onClick={() => setVisibilityOption('hidden')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all text-center gap-2 outline-none focus:ring-4 focus:ring-brand-blue/15 ${
                visibilityOption === 'hidden'
                  ? `border-red-500 ${theme === 'dark' ? 'bg-red-50/10' : 'bg-red-50/90'} text-red-600 shadow-sm`
                  : 'border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg/40'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
              </svg>
              <span className="text-sm font-bold">Oculto</span>
              <span className="text-[10px] text-brand-gray-light">No accesible a alumnos</span>
            </button>

            {/* Scheduled Option */}
            <button
              type="button"
              onClick={() => setVisibilityOption('scheduled')}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all text-center gap-2 outline-none focus:ring-4 focus:ring-brand-blue/15 ${
                visibilityOption === 'scheduled'
                  ? `border-purple-500 ${theme === 'dark' ? 'bg-purple-50/10' : 'bg-purple-50/90'} text-purple-600 shadow-sm`
                  : 'border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg/40'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008z" />
              </svg>
              <span className="text-sm font-bold">Programar</span>
              <span className="text-[10px] text-brand-gray-light">Publicar en fecha específica</span>
            </button>
          </div>
        </div>

        {visibilityOption === 'scheduled' && (
          <div className="space-y-2">
            <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider">Fecha de Publicación</label>
            <div>
              <input
                type="date"
                value={tempPublishDate}
                onChange={(e) => setTempPublishDate(e.target.value)}
                required
                className="w-full h-[46px] px-4 rounded-xl border border-brand-gray-border bg-surface text-brand-gray-dark font-medium text-sm focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all"
              />
            </div>
            <p className="text-[10px] text-brand-gray-light">El contenido permanecerá oculto hasta la fecha seleccionada.</p>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded-xl text-sm font-semibold transition-colors h-[46px]"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-brand-blue hover:bg-blue-700 text-white px-6 py-2 rounded-xl text-sm font-semibold shadow transition-colors h-[46px]"
          >
            Guardar Cambios
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default VisibilityModal;
