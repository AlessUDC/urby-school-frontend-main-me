import React from 'react';
import InputFloating from '../ui/InputFloating';
import SelectFloating from '../ui/SelectFloating';
import type { ExamQuestion } from '../../pages/VirtualClassroom';

interface ExamBuilderProps {
  unitName: string;
  weekName: string;
  editingExamId: string | null;
  editingQuestionIndex: number | null;
  setEditingQuestionIndex?: (index: number | null) => void;
  
  examTypeTab: 'physical' | 'digital';
  setExamTypeTab: (type: 'physical' | 'digital') => void;
  
  newExamTitle: string;
  setNewExamTitle: (title: string) => void;
  
  newExamCategory: 'parcial' | 'bimestral' | 'practice';
  setNewExamCategory: (category: 'parcial' | 'bimestral' | 'practice') => void;
  
  newExamDueDate: string;
  setNewExamDueDate: (date: string) => void;
  
  newExamQuestions: ExamQuestion[];
  setNewExamQuestions: React.Dispatch<React.SetStateAction<ExamQuestion[]>>;
  
  questionText: string;
  setQuestionText: (text: string) => void;
  
  questionType: 'multiple' | 'written';
  setQuestionType: (type: 'multiple' | 'written') => void;
  
  questionOptions: string[];
  setQuestionOptions: React.Dispatch<React.SetStateAction<string[]>>;
  
  correctOptionIndex: number;
  setCorrectOptionIndex: (index: number) => void;
  
  questionPoints: number;
  setQuestionPoints: (points: number) => void;
  
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  
  onAddQuestion: () => void;
  onStartEditQuestion: (idx: number) => void;
  onRemoveQuestion: (idx: number) => void;
  onCancelEditQuestion: () => void;
}

const ExamBuilder: React.FC<ExamBuilderProps> = ({
  unitName,
  weekName,
  editingExamId,
  editingQuestionIndex,
  setEditingQuestionIndex,
  examTypeTab,
  setExamTypeTab,
  newExamTitle,
  setNewExamTitle,
  newExamCategory,
  setNewExamCategory,
  newExamDueDate,
  setNewExamDueDate,
  newExamQuestions,
  setNewExamQuestions,
  questionText,
  setQuestionText,
  questionType,
  setQuestionType,
  questionOptions,
  setQuestionOptions,
  correctOptionIndex,
  setCorrectOptionIndex,
  questionPoints,
  setQuestionPoints,
  onSave,
  onCancel,
  onAddQuestion,
  onStartEditQuestion,
  onRemoveQuestion,
  onCancelEditQuestion
}) => {
  
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const updated = [...newExamQuestions];
    const draggedItem = updated[draggedIndex];
    updated.splice(draggedIndex, 1);
    updated.splice(index, 0, draggedItem);
    
    // Si hay una pregunta editándose, actualizamos su índice para que corresponda a su nueva posición en el arreglo
    if (editingQuestionIndex !== null && setEditingQuestionIndex) {
      const editedQuestion = newExamQuestions[editingQuestionIndex];
      if (editedQuestion) {
        const newEditIndex = updated.findIndex(q => q.id === editedQuestion.id);
        if (newEditIndex !== -1) {
          setEditingQuestionIndex(newEditIndex);
        }
      }
    }

    setNewExamQuestions(updated);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleRemoveQuestionOption = (index: number) => {
    if (questionOptions.length <= 2) return;
    const updated = questionOptions.filter((_, i) => i !== index);
    setQuestionOptions(updated);
    if (correctOptionIndex === index) {
      setCorrectOptionIndex(0);
    } else if (correctOptionIndex > index) {
      setCorrectOptionIndex(correctOptionIndex - 1);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header panel */}
      <div className="bg-surface border border-brand-gray-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center justify-center p-2 rounded-xl bg-brand-gray-bg hover:bg-brand-gray-border border border-brand-gray-border text-brand-gray-dark hover:text-brand-blue transition-all"
            title="Volver a la planificación"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </button>
          <div>
            <span className="text-[10px] text-brand-blue font-bold uppercase tracking-wider block">Constructor de Evaluaciones</span>
            <h4 className="font-bold text-brand-gray-dark text-base mt-0.5">
              {editingExamId ? 'Editar Examen' : 'Crear Nuevo Examen'}
            </h4>
          </div>
        </div>
        <div className=" md:items-center md:gap-2 hidden md:flex">
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-bold border border-brand-gray-border bg-surface text-brand-gray-dark px-4 py-2.5 rounded-xl hover:bg-brand-gray-bg transition-colors"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onSave}
            className="text-xs font-bold bg-brand-blue text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
          >
            {editingExamId ? 'Guardar Cambios' : 'Guardar y Crear Examen'}
          </button>
        </div>
      </div>

      {/* Subtitle / Context indicator */}
      <div className="bg-brand-gray-bg/50 border border-brand-gray-border/50 rounded-xl px-4 py-3 text-xs text-brand-gray-dark font-medium flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-brand-blue flex-shrink-0">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
        <span>Examen en: <strong className="text-brand-gray-dark font-semibold">{unitName}</strong> &bull; <strong className="text-brand-gray-dark font-semibold">{weekName}</strong></span>
      </div>

      {/* Stacked Workspace Layout */}
      <div className="space-y-6">
        
        {/* General Config */}
        <div className="bg-surface border border-brand-gray-border rounded-xl p-5 shadow-sm space-y-4">
          <h5 className="font-bold text-brand-gray-dark text-xs uppercase tracking-wide border-b border-brand-gray-border pb-2">
            1. Configuración General
          </h5>

          {/* Exam Type Selection */}
          <div className="space-y-1.5">
            <label className="block text-[10px] uppercase font-bold text-brand-gray-light tracking-wide">Tipo de Examen</label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-brand-gray-bg/40 rounded-xl border border-brand-gray-border/50">
              <button
                type="button"
                onClick={() => setExamTypeTab('physical')}
                className={`py-2.5 rounded-lg text-xs font-bold transition-all ${
                  examTypeTab === 'physical'
                    ? 'bg-surface text-brand-blue shadow-sm border border-brand-gray-border'
                    : 'text-brand-gray-light hover:text-brand-gray-dark'
                }`}
              >
                Examen Físico
              </button>
              <button
                type="button"
                onClick={() => setExamTypeTab('digital')}
                className={`py-2.5 rounded-lg text-xs font-bold transition-all ${
                  examTypeTab === 'digital'
                    ? 'bg-surface text-brand-blue shadow-sm border border-brand-gray-border'
                    : 'text-brand-gray-light hover:text-brand-gray-dark'
                }`}
              >
                Examen Digital
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <InputFloating
                id="builder-exam-title"
                label="Título de la Evaluación"
                type="text"
                value={newExamTitle}
                onChange={(e) => setNewExamTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <SelectFloating
                  id="builder-exam-category"
                  label="Categoría"
                  value={newExamCategory}
                  onChange={(e) => setNewExamCategory(e.target.value as any)}
                  required
                >
                  <option value="practice">Práctica</option>
                  <option value="parcial">Examen Parcial</option>
                  <option value="bimestral">Examen Bimestral</option>
                </SelectFloating>
              </div>

              <div>
                <input
                  type="date"
                  value={newExamDueDate}
                  onChange={(e) => setNewExamDueDate(e.target.value)}
                  required
                  className="w-full h-[46px] px-4 rounded-xl border border-brand-gray-border bg-surface text-brand-gray-dark font-medium text-sm focus:ring-4 focus:ring-brand-blue/15 focus:border-brand-blue outline-none transition-all"
                  placeholder="Fecha de Examen"
                  title="Fecha programada del Examen"
                />
              </div>
            </div>

            {examTypeTab === 'physical' && (
              <div className="bg-amber-50/40 border border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/50 rounded-xl p-4 space-y-2">
                <p className="text-xs font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                  💡 Examen Físico (En Papel)
                </p>
                <p className="text-[11px] text-amber-700 dark:text-amber-300 leading-relaxed">
                  Los alumnos resolverán el examen en formato presencial impreso. El sistema creará una columna en el registro de notas para calificar de forma manual.
                </p>
                <div className="pt-2">
                  <label className="block text-[10px] uppercase font-bold text-brand-gray-light tracking-wide mb-1">
                    Solucionario / Documento de Preguntas
                  </label>
                  <div className="flex items-center justify-between border border-dashed border-brand-gray-border/80 dark:border-brand-gray-border/40 rounded-xl p-2.5 bg-surface dark:bg-brand-gray-bg/10 text-[11px]">
                    <span className="text-brand-gray-light dark:text-brand-gray-light/80">Cargar solucionario PDF...</span>
                    <span className="bg-brand-gray-bg dark:bg-brand-gray-border/40 px-2.5 py-1 rounded font-bold text-brand-gray-dark dark:text-brand-gray-light cursor-pointer hover:bg-brand-gray-border dark:hover:bg-brand-gray-border/60">Examinar</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Question Builder / Info */}
        <div className="bg-surface border border-brand-gray-border rounded-xl p-5 shadow-sm space-y-4">
          <h5 className="font-bold text-brand-gray-dark text-xs uppercase tracking-wide border-b border-brand-gray-border pb-2">
            {examTypeTab === 'digital' ? '2. Banco de Preguntas del Examen' : '2. Estructura de la Evaluación'}
          </h5>

          {examTypeTab === 'physical' ? (
            <div className="py-8 text-center space-y-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.2} stroke="currentColor" className="w-12 h-12 text-brand-gray-light mx-auto">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <p className="text-xs text-brand-gray-dark font-semibold">Configuración de Examen Físico Completa</p>
              <p className="text-xs text-brand-gray-light max-w-sm mx-auto leading-relaxed">
                No se requieren configurar preguntas virtuales para exámenes tomados físicamente. Puedes presionar "Guardar y Crear Examen" arriba a la derecha.
              </p>
            </div>
          ) : (
            <>
              {/* DIGITAL BUILDER */}
              <div className="space-y-4">
                {/* Current questions list */}
                <div className="space-y-2">
                  <p className="text-[10px] uppercase font-bold text-brand-gray-light tracking-wide">Preguntas Agregadas ({newExamQuestions.length})</p>
                  {newExamQuestions.length > 0 ? (
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {newExamQuestions.map((q, idx) => (
                        <div
                          key={q.id}
                          draggable
                          onDragStart={(e) => handleDragStart(e, idx)}
                          onDragOver={(e) => handleDragOver(e, idx)}
                          onDragEnd={handleDragEnd}
                          className={`flex justify-between items-center p-3 rounded-xl bg-brand-gray-bg/30 border border-brand-gray-border/60 text-xs transition-all duration-150 ${
                            draggedIndex === idx
                              ? 'opacity-40 border-dashed border-brand-blue bg-brand-blue/5 scale-[0.98]'
                              : 'hover:border-brand-gray-border hover:bg-brand-gray-bg/50'
                          }`}
                        >
                          <div className="flex items-center flex-1 min-w-0 pr-2">
                            {/* Drag Handle */}
                            <div className="cursor-grab active:cursor-grabbing p-1.5 hover:bg-brand-gray-border/30 rounded mr-2 text-brand-gray-light hover:text-brand-gray-dark transition-colors flex-shrink-0">
                              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-3.5 h-3.5">
                                <path d="M8.5 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-10 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm-10 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm5 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                              </svg>
                            </div>
                            <div className="truncate">
                              <span className="font-bold text-brand-blue">{idx + 1}. </span>
                              <span className="text-brand-gray-dark font-semibold">{q.text}</span>
                              <span className="text-[9px] font-bold text-brand-blue ml-2 bg-brand-blue/5 px-1.5 py-0.5 rounded border border-brand-blue/15">
                                {q.type === 'multiple' ? 'Alternativas' : 'Escrito'} ({q.points} pts)
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => onStartEditQuestion(idx)}
                              disabled={editingQuestionIndex !== null}
                              className={`font-bold px-2.5 py-1 rounded-lg transition-colors ${
                                editingQuestionIndex !== null
                                  ? 'hidden'
                                  : 'text-brand-blue hover:text-blue-700 hover:bg-brand-blue/5'
                              }`}
                            >
                              Editar
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveQuestion(idx)}
                              disabled={editingQuestionIndex !== null}
                              className={`font-bold px-2.5 py-1 rounded-lg transition-colors ${
                                editingQuestionIndex !== null
                                  ? 'hidden'
                                  : 'text-red-500 hover:text-red-700 hover:bg-red-50'
                              }`}
                            >
                              Quitar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-brand-gray-light italic text-center px-2 md:px-4 py-4 md:py-6 bg-brand-gray-bg/15 rounded-xl border border-dashed border-brand-gray-border/55">
                      Aún no has agregado preguntas a este examen digital. Utiliza el constructor de abajo.
                    </p>
                  )}
                </div>

                {/* Add question sub-form */}
                <div className="bg-brand-gray-bg/25 border border-brand-gray-border/60 rounded-xl p-4 space-y-6">
                  <p className="text-xs font-bold text-brand-blue uppercase tracking-wider flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
                    {editingQuestionIndex !== null ? `Editar Pregunta #${editingQuestionIndex + 1}` : 'Añadir Nueva Pregunta'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="sm:col-span-2">
                      <label className="block text-[9px] uppercase font-bold text-brand-gray-light tracking-wide mb-1">Enunciado de la Pregunta</label>
                      <input
                        type="text"
                        value={questionText}
                        onChange={(e) => setQuestionText(e.target.value)}
                        placeholder="Ej. ¿Cuánto es 15% de 200?"
                        className="w-full h-[38px] px-3 rounded-lg border border-brand-gray-border bg-surface text-xs text-brand-gray-dark focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-bold text-brand-gray-light tracking-wide mb-1">Tipo de Respuesta</label>
                      <select
                        value={questionType}
                        onChange={(e: any) => setQuestionType(e.target.value)}
                        className="w-full h-[38px] px-2 rounded-lg border border-brand-gray-border bg-surface text-xs text-brand-gray-dark focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all"
                      >
                        <option value="multiple">Opción Múltiple</option>
                        <option value="written">Escrita (Abierta)</option>
                      </select>
                    </div>
                  </div>

                  {questionType === 'multiple' && (
                    <div className="space-y-4 bg-surface p-4 rounded-xl border border-brand-gray-border/60">
                      <p className="text-xs font-bold text-brand-gray-dark uppercase tracking-wider">Alternativas de Respuesta (Marca la correcta):</p>
                      <div className="space-y-3">
                        {questionOptions.map((opt, oIdx) => (
                          <div key={oIdx} className="flex items-center gap-3">
                            <div className="flex items-center justify-center">
                              <input
                                type="radio"
                                name="builder-correct-option"
                                checked={correctOptionIndex === oIdx}
                                onChange={() => setCorrectOptionIndex(oIdx)}
                                className="w-4 h-4 accent-brand-blue cursor-pointer"
                                title="Marcar como correcta"
                              />
                            </div>
                            <div className="flex-1">
                              <input
                                type="text"
                                value={opt}
                                onChange={(e) => {
                                  const updated = [...questionOptions];
                                  updated[oIdx] = e.target.value;
                                  setQuestionOptions(updated);
                                }}
                                placeholder={`Alternativa ${String.fromCharCode(65 + oIdx)}`}
                                className="w-full h-[38px] px-3 rounded-lg border border-brand-gray-border bg-surface text-xs text-brand-gray-dark focus:ring-4 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all"
                              />
                            </div>
                            {questionOptions.length > 2 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveQuestionOption(oIdx)}
                                className="p-2 text-red-500 hover:text-red-700 hover:bg-red-55 rounded-xl transition-all"
                                title="Eliminar alternativa"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col md:flex-row items-center justify-between pt-3 gap-3 md:gap-0 border-t border-brand-gray-border/40 mt-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (questionOptions.length < 8) {
                              setQuestionOptions([...questionOptions, '']);
                            }
                          }}
                          disabled={questionOptions.length >= 8}
                          className="w-full md:w-fit text-[13px] font-black text-blue-500 bg-brand-blue/5 hover:bg-brand-blue/20 disabled:opacity-50 disabled:pointer-events-none px-4 py-2 rounded-xl border border-brand-blue/15 transition-all"
                        >
                          + Agregar Alternativa
                        </button>

                        <span className="text-[10px] md:text-xs text-brand-gray-light font-semibold">
                          {questionOptions.length} de 8 alternativas máx.
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center border-t border-brand-gray-border/40 pt-6">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-brand-gray-light uppercase">Puntos:</span>
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={questionPoints}
                        onChange={(e) => setQuestionPoints(Number(e.target.value))}
                        className="w-14 h-8 px-2 rounded border border-brand-gray-border bg-surface text-center font-bold text-xs text-brand-gray-dark focus:outline-none focus:border-brand-blue"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      {editingQuestionIndex !== null && (
                        <button
                          type="button"
                          onClick={onCancelEditQuestion}
                          className="text-xs font-bold border border-brand-gray-border bg-surface text-brand-gray-dark px-3 py-2 rounded-xl hover:bg-brand-gray-bg transition-colors"
                        >
                          Cancelar Edición
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={onAddQuestion}
                        className="bg-brand-blue hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm"
                      >
                        {editingQuestionIndex !== null ? 'Guardar Cambios' : 'Agregar Pregunta'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center gap-2 md:hidden">
                <button
                  type="button"
                  onClick={onCancel}
                  className="text-sm font-semibold border border-brand-gray-border bg-surface text-brand-gray-dark px-3 py-2.5 rounded-xl hover:bg-brand-gray-bg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={onSave}
                  className="text-sm font-semibold bg-brand-blue text-white px-3 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
                >
                  {editingExamId ? 'Guardar Cambios' : 'Guardar y Crear Examen'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExamBuilder;
