import React from 'react';
import Modal from '../ui/Modal';
import InputFloating from '../ui/InputFloating';
import SelectFloating from '../ui/SelectFloating';
import type { ClassroomCourse } from '../../pages/VirtualClassroom';
import { useTenant } from '../../context/TenantContext';

// --- ADD MATERIAL MODAL ---
interface AddMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCourse: ClassroomCourse;
  newMaterial: {
    title: string;
    type: 'pdf' | 'video' | 'link';
    fileSize?: string;
    url: string;
    unitId: string;
    weekId: string;
    publishDate?: string;
  };
  setNewMaterial: (material: any) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AddMaterialModal: React.FC<AddMaterialModalProps> = ({
  isOpen,
  onClose,
  activeCourse,
  newMaterial,
  setNewMaterial,
  onSubmit,
}) => {
  const { tenantInfo } = useTenant();
  const periodLabel = tenantInfo.periodType === 'trimestre' ? 'Trimestre' : 'Bimestre';
  const targetUnit = activeCourse.units.find((u) => u.id === newMaterial.unitId);
  const targetWeek = targetUnit?.weeks?.find((w) => w.id === newMaterial.weekId);
  const targetUnitName = targetUnit?.name || `${periodLabel} no seleccionado`;
  const targetWeekName = targetWeek?.name || 'Semana no seleccionada';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agregar Recurso de Clase">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="bg-brand-gray-bg/50 border border-brand-gray-border/50 rounded-xl px-4 py-3 text-xs text-brand-gray-dark font-medium flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-brand-blue shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 2.24a.75.75 0 011.1-.363l3 2a.75.75 0 010 1.226l-3 2a.75.75 0 01-1.1-.63V8.25H4.5A2.25 2.25 0 002.25 10.5v8.25A2.25 2.25 0 004.5 21h10.5A2.25 2.25 0 0017.25 18.75V16.5" />
          </svg>
          <span>
            Publicando en: <strong className="text-brand-gray-dark font-semibold">{targetUnitName}</strong> &bull;{' '}
            <strong className="text-brand-gray-dark font-semibold">{targetWeekName}</strong>
          </span>
        </div>

        <div>
          <InputFloating
            id="material-title"
            label="Título del Recurso"
            type="text"
            value={newMaterial.title}
            onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <SelectFloating
              id="material-type"
              label="Tipo"
              value={newMaterial.type}
              onChange={(e) => setNewMaterial({ ...newMaterial, type: e.target.value })}
            >
              <option value="pdf">Documento PDF</option>
              <option value="video">Video Didáctico</option>
              <option value="link">Página Web / Enlace</option>
            </SelectFloating>
          </div>
          <div>
            <InputFloating
              id="material-fileSize"
              label="Peso del Archivo"
              type="text"
              value={newMaterial.fileSize || ''}
              onChange={(e) => setNewMaterial({ ...newMaterial, fileSize: e.target.value })}
              placeholder="Ej. 2.1 MB"
              disabled={newMaterial.type === 'link'}
            />
          </div>
        </div>

        <div>
          <InputFloating
            id="material-url"
            label="URL del Recurso (Video o Web)"
            type="url"
            value={newMaterial.url}
            onChange={(e) => setNewMaterial({ ...newMaterial, url: e.target.value })}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold shadow transition-colors"
          >
            Publicar Recurso
          </button>
        </div>
      </form>
    </Modal>
  );
};

// --- ADD TASK MODAL ---
interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCourse: ClassroomCourse;
  newTask: {
    title: string;
    description: string;
    dueDate: string;
    unitId: string;
    weekId: string;
    publishDate?: string;
  };
  setNewTask: (task: any) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AddTaskModal: React.FC<AddTaskModalProps> = ({
  isOpen,
  onClose,
  activeCourse,
  newTask,
  setNewTask,
  onSubmit,
}) => {
  const { tenantInfo } = useTenant();
  const periodLabel = tenantInfo.periodType === 'trimestre' ? 'Trimestre' : 'Bimestre';
  const targetUnit = activeCourse.units.find((u) => u.id === newTask.unitId);
  const targetWeek = targetUnit?.weeks?.find((w) => w.id === newTask.weekId);
  const targetUnitName = targetUnit?.name || `${periodLabel} no seleccionado`;
  const targetWeekName = targetWeek?.name || 'Semana no seleccionada';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Crear Nueva Actividad / Tarea">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="bg-brand-gray-bg/50 border border-brand-gray-border/50 rounded-xl px-4 py-3 text-xs text-brand-gray-dark font-medium flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-brand-blue shrink-0">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 2.24a.75.75 0 011.1-.363l3 2a.75.75 0 010 1.226l-3 2a.75.75 0 01-1.1-.63V8.25H4.5A2.25 2.25 0 002.25 10.5v8.25A2.25 2.25 0 004.5 21h10.5A2.25 2.25 0 0017.25 18.75V16.5" />
          </svg>
          <span>
            Creando tarea en: <strong className="text-brand-gray-dark font-semibold">{targetUnitName}</strong> &bull;{' '}
            <strong className="text-brand-gray-dark font-semibold">{targetWeekName}</strong>
          </span>
        </div>

        <div>
          <InputFloating
            id="task-title"
            label="Título de la Tarea"
            type="text"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            required
          />
        </div>

        <div>
          <InputFloating
            id="task-due"
            label="Fecha Límite (Entrega)"
            type="date"
            value={newTask.dueDate}
            onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Descripción e Indicaciones</label>
          <textarea
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            rows={4}
            className="w-full text-sm bg-surface border border-brand-gray-border rounded-xl p-3 text-brand-gray-dark focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all"
            placeholder="Escribe los enunciados, recomendaciones o criterios de evaluación..."
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold shadow transition-colors"
          >
            Crear Actividad
          </button>
        </div>
      </form>
    </Modal>
  );
};

// --- ADD UNIT MODAL ---
interface AddUnitModalProps {
  isOpen: boolean;
  onClose: () => void;
  newUnitName: string;
  setNewUnitName: (name: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AddUnitModal: React.FC<AddUnitModalProps> = ({
  isOpen,
  onClose,
  newUnitName,
  setNewUnitName,
  onSubmit,
}) => {
  const { tenantInfo } = useTenant();
  const periodLabel = tenantInfo.periodType === 'trimestre' ? 'Trimestre' : 'Bimestre';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Agregar Nuevo ${periodLabel}`}>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <InputFloating
            id="unit-name"
            label={`Nombre del ${periodLabel}`}
            type="text"
            value={newUnitName}
            onChange={(e) => setNewUnitName(e.target.value)}
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold shadow transition-colors"
          >
            Guardar {periodLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
};

// --- ADD WEEK MODAL ---
interface AddWeekModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCourse: ClassroomCourse;
  selectedUnitIdForWeek: string;
  setSelectedUnitIdForWeek: (unitId: string) => void;
  newWeekName: string;
  setNewWeekName: (name: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AddWeekModal: React.FC<AddWeekModalProps> = ({
  isOpen,
  onClose,
  activeCourse,
  selectedUnitIdForWeek,
  setSelectedUnitIdForWeek,
  newWeekName,
  setNewWeekName,
  onSubmit,
}) => {
  const { tenantInfo } = useTenant();
  const periodLabel = tenantInfo.periodType === 'trimestre' ? 'Trimestre' : 'Bimestre';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agregar Nueva Semana / Bloque">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <SelectFloating
            id="week-unit-select"
            label={`Seleccione ${periodLabel}`}
            value={selectedUnitIdForWeek}
            onChange={(e) => setSelectedUnitIdForWeek(e.target.value)}
            required
          >
            <option value="" disabled>Seleccione {periodLabel}</option>
            {activeCourse.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </SelectFloating>
        </div>

        <div>
          <InputFloating
            id="week-name"
            label="Nombre de la Semana / Bloque"
            type="text"
            value={newWeekName}
            onChange={(e) => setNewWeekName(e.target.value)}
            placeholder=' '
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold shadow transition-colors"
          >
            Guardar Semana
          </button>
        </div>
      </form>
    </Modal>
  );
};

// --- ADD ANNOUNCEMENT MODAL ---
interface AddAnnouncementModalProps {
  isOpen: boolean;
  onClose: () => void;
  newAnnouncement: {
    title: string;
    content: string;
  };
  setNewAnnouncement: (announcement: any) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AddAnnouncementModal: React.FC<AddAnnouncementModalProps> = ({
  isOpen,
  onClose,
  newAnnouncement,
  setNewAnnouncement,
  onSubmit,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Publicar Anuncio en el Curso">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <InputFloating
            id="announcement-title"
            label="Título del Anuncio"
            type="text"
            value={newAnnouncement.title}
            onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Contenido / Mensaje</label>
          <textarea
            value={newAnnouncement.content}
            onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
            rows={5}
            className="w-full text-sm bg-surface border border-brand-gray-border rounded-xl p-3 text-brand-gray-dark focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all"
            placeholder="Escribe el mensaje o recordatorio para los alumnos..."
            required
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold shadow transition-colors"
          >
            Publicar Anuncio
          </button>
        </div>
      </form>
    </Modal>
  );
};
