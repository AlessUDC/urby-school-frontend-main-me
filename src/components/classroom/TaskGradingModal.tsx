import React from 'react';
import Modal from '../ui/Modal';
import InputFloating from '../ui/InputFloating';

interface TaskGradingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSubmission: {
    id: string;
    studentName: string;
    submittedDate: string;
    fileName: string;
    grade: number | null;
    feedback?: string;
  } | null;
  tempGrade: string;
  setTempGrade: (grade: string) => void;
  tempFeedback: string;
  setTempFeedback: (feedback: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const TaskGradingModal: React.FC<TaskGradingModalProps> = ({
  isOpen,
  onClose,
  selectedSubmission,
  tempGrade,
  setTempGrade,
  tempFeedback,
  setTempFeedback,
  onSubmit,
}) => {
  if (!selectedSubmission) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Calificar Entrega: ${selectedSubmission.studentName}`}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <p className="text-xs text-brand-gray-light font-bold uppercase tracking-wider mb-1">Archivo Enviado</p>
          <p className="text-sm font-black text-blue-500">{selectedSubmission.fileName}</p>
        </div>

        <div>
          <InputFloating
            id="grade-input"
            label="Nota (Rango 0 - 20)"
            type="number"
            min={0}
            max={20}
            value={tempGrade}
            onChange={(e) => setTempGrade(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Retroalimentación / Feedback</label>
          <textarea
            value={tempFeedback}
            onChange={(e) => setTempFeedback(e.target.value)}
            rows={4}
            className="w-full text-sm bg-surface border border-brand-gray-border rounded-xl p-3 text-brand-gray-dark focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all"
            placeholder="Escribe sugerencias u observaciones para el alumno..."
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
            Guardar Calificación
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default TaskGradingModal;
