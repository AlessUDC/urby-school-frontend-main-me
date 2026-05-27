import React from 'react';
import type { ClassroomCourse, Exam, Task } from '../../pages/VirtualClassroom';
import { useTenant } from '../../context/TenantContext';

interface ClassroomContentTabProps {
  activeCourse: ClassroomCourse;
  getItemVisibilityStatus: (item: { visible?: boolean; publishDate?: string }) => {
    status: 'visible' | 'hidden' | 'scheduled';
    label: string;
    date?: string;
  };
  openVisibilityModal: (
    type: 'unit' | 'week' | 'material' | 'task' | 'exam',
    title: string,
    visible: boolean,
    publishDate: string | undefined,
    unitId: string,
    weekId?: string,
    itemId?: string
  ) => void;
  setIsAddUnitOpen: (open: boolean) => void;
  setSelectedUnitIdForWeek: (unitId: string) => void;
  setIsAddWeekOpen: (open: boolean) => void;
  setIsAddMaterialOpen: (open: boolean) => void;
  setIsAddTaskOpen: (open: boolean) => void;
  setNewMaterial: (material: any) => void;
  setNewTask: (task: any) => void;
  setNewExamTitle: (title: string) => void;
  setNewExamCategory: (category: 'parcial' | 'bimestral' | 'practice') => void;
  setNewExamDueDate: (date: string) => void;
  setNewExamPublishDate: (date: string) => void;
  setNewExamQuestions: (questions: any[]) => void;
  setSelectedUnitIdForExam: (unitId: string) => void;
  setSelectedWeekIdForExam: (weekId: string) => void;
  setExamTypeTab: (type: 'physical' | 'digital') => void;
  setActiveExamToGrade: (context: any) => void;
  setActiveExamBuilderContext: (context: any) => void;
  handleStartEditExam: (unitId: string, weekId: string, exam: Exam) => void;
  setSelectedTask: (task: Task) => void;
  setActiveTab: (tab: 'content' | 'tasks' | 'announcements') => void;
}

const ClassroomContentTab: React.FC<ClassroomContentTabProps> = ({
  activeCourse,
  getItemVisibilityStatus,
  openVisibilityModal,
  setIsAddUnitOpen,
  setSelectedUnitIdForWeek,
  setIsAddWeekOpen,
  setIsAddMaterialOpen,
  setIsAddTaskOpen,
  setNewMaterial,
  setNewTask,
  setNewExamTitle,
  setNewExamCategory,
  setNewExamDueDate,
  setNewExamPublishDate,
  setNewExamQuestions,
  setSelectedUnitIdForExam,
  setSelectedWeekIdForExam,
  setExamTypeTab,
  setActiveExamToGrade,
  setActiveExamBuilderContext,
  handleStartEditExam,
  setSelectedTask,
  setActiveTab,
}) => {
  const { tenantInfo } = useTenant();
  const [collapsedUnits, setCollapsedUnits] = React.useState<Record<string, boolean>>({});
  const [collapsedWeeks, setCollapsedWeeks] = React.useState<Record<string, boolean>>({});

  const toggleUnit = (unitId: string) => {
    setCollapsedUnits(prev => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  const toggleWeek = (weekId: string) => {
    setCollapsedWeeks(prev => ({ ...prev, [weekId]: !prev[weekId] }));
  };

  const periodLabel = tenantInfo.periodType === 'trimestre' ? 'Trimestre' : 'Bimestre';
  const periodLabelLower = tenantInfo.periodType === 'trimestre' ? 'trimestre' : 'bimestre';
  const periodLabelPlural = tenantInfo.periodType === 'trimestre' ? 'trimestres' : 'bimestres';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-surface border border-brand-gray-border p-4 rounded-lg shadow-sm gap-4">
        <div>
          <h4 className="font-bold text-brand-gray-dark text-base">Planificación y Recursos del Año</h4>
          <p className="text-xs text-brand-gray-light">Organiza el material de clase por {periodLabelPlural} y bloques semanales.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsAddUnitOpen(true)}
            className="bg-brand-gray-bg hover:bg-brand-gray-border border border-brand-gray-border text-brand-gray-dark text-xs font-bold px-3 py-2 rounded transition-colors flex items-center"
          >
            + {periodLabel}
          </button>
          <button
            onClick={() => {
              if ((activeCourse?.units || []).length === 0) {
                alert(`Crea un ${periodLabel} primero.`);
                return;
              }
              setSelectedUnitIdForWeek(activeCourse?.units[0].id || '');
              setIsAddWeekOpen(true);
            }}
            className="bg-brand-gray-bg hover:bg-brand-gray-border border border-brand-gray-border text-brand-gray-dark text-xs font-bold px-3 py-2 rounded transition-colors flex items-center"
          >
            + Semana
          </button>
        </div>
      </div>

      {activeCourse?.units.map((unit) => {
        const unitStatus = getItemVisibilityStatus(unit);
        const isUnitDimmed = unitStatus.status === 'hidden' || unitStatus.status === 'scheduled';
        return (
          <div
            key={unit.id}
            className={`bg-surface border border-brand-gray-border rounded-xl shadow-sm overflow-hidden transition-all ${
              isUnitDimmed ? 'opacity-70 bg-brand-gray-bg/10 font-normal' : ''
            }`}
          >
            {/* Bimestre Header */}
            <div className="bg-brand-gray-bg/40 px-3 md:px-6 py-4 border-b border-brand-gray-border flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <div className="flex flex-wrap items-center space-x-3 w-full sm:w-auto justify-between sm:justify-start">
                <button
                  onClick={() => toggleUnit(unit.id)}
                  className="flex items-center space-x-2 focus:outline-none hover:text-brand-blue text-left transition-colors flex-1"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className={`w-4 h-4 text-brand-gray-dark transition-transform ${collapsedUnits[unit.id] ? '-rotate-90' : ''}`}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                  <h5 className="font-bold text-brand-gray-dark text-md w-full">{unit.name}</h5>
                </button>
                
                {/* Desktop status badges */}
                <div className="hidden sm:flex items-center space-x-2">
                  {unitStatus.status === 'hidden' && (
                    <span className="bg-red-100 text-red-700 border border-red-200 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      Oculto
                    </span>
                  )}
                  {unitStatus.status === 'scheduled' && (
                    <span className="bg-purple-100 text-purple-700 border border-purple-200 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider flex items-center gap-1">
                      📅 {unitStatus.label}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2 self-start sm:self-auto w-full sm:w-auto justify-start  md:justify-between sm:justify-end gap-1 mt-2 sm:mt-0">
                {/* Mobile status badges */}
                <div className="flex sm:hidden items-center mr-auto$">
                  {unitStatus.status === 'hidden' && (
                    <span className="bg-red-100 text-red-700 border border-red-200 text-[9px] px-2 py-1 rounded font-bold uppercase tracking-wider">
                      Oculto
                    </span>
                  )}
                  {unitStatus.status === 'scheduled' && (
                    <span className="bg-purple-100 text-purple-700 border border-purple-200 text-[9px] px-2 py-1 rounded font-bold uppercase tracking-wider flex flex-col items-center justify-center leading-tight">
                      <span className="flex items-center gap-1 font-bold">📅 PROGRAMADO:</span>
                      <span className="text-[9px] font-bold mt-0.5">{unitStatus.label.replace('Programado: ', '')}</span>
                    </span>
                  )}
                </div>

                <button
                  onClick={() => {
                    setSelectedUnitIdForWeek(unit.id);
                    setIsAddWeekOpen(true);
                  }}
                  className="bg-brand-gray-bg hover:bg-brand-gray-border border border-brand-gray-border text-brand-gray-dark text-[11px] font-bold px-2.5 py-1.5 sm:py-1 rounded transition-colors"
                  title="Agregar bloque semanal"
                >
                  + Semana
                </button>

                <button
                  onClick={() =>
                    openVisibilityModal(
                      'unit',
                      unit.name,
                      unit.visible !== false,
                      unit.publishDate,
                      unit.id
                    )
                  }
                  className={`p-2 sm:p-1.5 rounded border transition-colors ${
                    unitStatus.status === 'visible'
                      ? 'bg-surface text-brand-gray-light hover:text-brand-blue border-brand-gray-border'
                      : unitStatus.status === 'scheduled'
                      ? 'bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100'
                      : 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100'
                  }`}
                  title="Configurar visibilidad"
                >
                  {unitStatus.status === 'visible' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ) : unitStatus.status === 'scheduled' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-purple-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-red-500 font-black">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Bimestre Body: Weeks List */}
            {!collapsedUnits[unit.id] && (
              <div className="p-3 space-y-6">
                {(!unit.weeks || unit.weeks.length === 0) ? (
                  <p className="text-xs text-brand-gray-light italic text-center py-4">
                    No hay semanas planificadas en este {periodLabelLower}. Haz clic en "+ Semana" para agregar.
                  </p>
                ) : (
                unit.weeks.map((week) => {
                  const weekStatus = getItemVisibilityStatus(week);
                  const isWeekDimmed = weekStatus.status === 'hidden' || weekStatus.status === 'scheduled';
                  return (
                    <div
                      key={week.id}
                      className={`border border-brand-gray-border/60 rounded-xl overflow-hidden transition-all ${
                        isWeekDimmed ? 'opacity-70 bg-brand-gray-bg/5 font-normal' : 'bg-brand-gray-bg/10'
                      }`}>
                      {/* Week Header */}
                      <div className="px-4 py-3 bg-brand-gray-bg/50 border-b border-brand-gray-border/60">
                        {/* Desktop Layout */}
                        <div className="hidden sm:flex justify-between items-center w-full">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => toggleWeek(week.id)}
                              className="flex items-center space-x-2 focus:outline-none hover:text-brand-blue text-left transition-colors"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2.5}
                                stroke="currentColor"
                                className={`w-3.5 h-3.5 text-brand-gray-dark transition-transform ${collapsedWeeks[week.id] ? '-rotate-90' : ''}`}
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                              </svg>
                              <h6 className="font-bold text-brand-gray-dark text-md">{week.name}</h6>
                            </button>

                            {/* Desktop status badges */}
                            <div className="flex items-center space-x-2">
                              {weekStatus.status === 'hidden' && (
                                <span className="bg-red-50 text-red-600 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                  Oculto
                                </span>
                              )}
                              {weekStatus.status === 'scheduled' && (
                                <span className="bg-purple-50 text-purple-600 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider flex items-center gap-1">
                                  📅 {weekStatus.label}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 md:space-x-6">
                            <button
                              onClick={() => {
                                setNewMaterial({
                                  title: '',
                                  type: 'pdf',
                                  fileSize: '1.2 MB',
                                  url: '',
                                  unitId: unit.id,
                                  weekId: week.id,
                                  publishDate: '',
                                });
                                setIsAddMaterialOpen(true);
                              }}
                              className="text-blue-500 hover:text-blue-700 text-xs font-bold px-2 py-1 transition-colors"
                            >
                              + Recurso
                            </button>
                            <button
                              onClick={() => {
                                setNewTask({
                                  title: '',
                                  description: '',
                                  dueDate: '',
                                  unitId: unit.id,
                                  weekId: week.id,
                                  publishDate: '',
                                });
                                setIsAddTaskOpen(true);
                              }}
                              className="text-blue-500 hover:text-blue-700 text-xs font-bold px-2 py-1 border-l border-brand-gray-border transition-colors"
                            >
                              + Tarea
                            </button>
                            <button
                              onClick={() => {
                                setNewExamTitle('');
                                setNewExamCategory('parcial');
                                setNewExamDueDate('');
                                setNewExamPublishDate('');
                                setNewExamQuestions([]);
                                setSelectedUnitIdForExam(unit.id);
                                setSelectedWeekIdForExam(week.id);
                                setExamTypeTab('physical');
                                setActiveExamToGrade(null);
                                setActiveExamBuilderContext({ unitId: unit.id, weekId: week.id });
                              }}
                              className="text-blue-500 hover:text-blue-700 text-xs font-bold px-2 py-1 border-l border-brand-gray-border transition-colors"
                            >
                              + Examen
                            </button>

                            <button
                              onClick={() =>
                                openVisibilityModal(
                                  'week',
                                  week.name,
                                  week.visible !== false,
                                  week.publishDate,
                                  unit.id,
                                  week.id
                                )
                              }
                              className="p-1.5 rounded border border-brand-gray-border/50 bg-surface transition-colors text-brand-gray-light hover:text-brand-blue"
                              title="Configurar visibilidad"
                            >
                              {weekStatus.status === 'visible' ? (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                              ) : weekStatus.status === 'scheduled' ? (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-purple-600">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008z" />
                                </svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-red-500">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>

                        {/* Mobile Layout */}
                        <div className="flex flex-col gap-2 w-full sm:hidden">
                          {/* Fila 1: Chevron + Nombre de la semana (sin cambios) */}
                          <div className="flex items-center w-full">
                            <button
                              onClick={() => toggleWeek(week.id)}
                              className="flex items-center space-x-2 focus:outline-none hover:text-brand-blue text-left transition-colors"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2.5}
                                stroke="currentColor"
                                className={`w-3.5 h-3.5 text-brand-gray-dark transition-transform ${collapsedWeeks[week.id] ? '-rotate-90' : ''}`}
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                              </svg>
                              <h6 className="font-bold text-brand-gray-dark text-md">{week.name}</h6>
                            </button>
                          </div>

                          {/* Fila 2: Botones + Recurso, + Tarea, + Examen + Ícono de visibilidad (con tooltip en hover) */}
                          <div className="flex items-center justify-between w-full mt-1">
                            <div className="flex items-center justify-between w-full text-xs font-bold text-blue-500">
                              <button
                                onClick={() => {
                                  setNewMaterial({
                                    title: '',
                                    type: 'pdf',
                                    fileSize: '1.2 MB',
                                    url: '',
                                    unitId: unit.id,
                                    weekId: week.id,
                                    publishDate: '',
                                  });
                                  setIsAddMaterialOpen(true);
                                }}
                                className="hover:text-blue-700 transition-colors"
                              >
                                + Recurso
                              </button>
                              <span className="mx-2 text-brand-gray-border">|</span>
                              <button
                                onClick={() => {
                                  setNewTask({
                                    title: '',
                                    description: '',
                                    dueDate: '',
                                    unitId: unit.id,
                                    weekId: week.id,
                                    publishDate: '',
                                  });
                                  setIsAddTaskOpen(true);
                                }}
                                className="hover:text-blue-700 transition-colors"
                              >
                                + Tarea
                              </button>
                              <span className="mx-2 text-brand-gray-border">|</span>
                              <button
                                onClick={() => {
                                  setNewExamTitle('');
                                  setNewExamCategory('parcial');
                                  setNewExamDueDate('');
                                  setNewExamPublishDate('');
                                  setNewExamQuestions([]);
                                  setSelectedUnitIdForExam(unit.id);
                                  setSelectedWeekIdForExam(week.id);
                                  setExamTypeTab('physical');
                                  setActiveExamToGrade(null);
                                  setActiveExamBuilderContext({ unitId: unit.id, weekId: week.id });
                                }}
                                className="hover:text-blue-700 transition-colors"
                              >
                                + Examen
                              </button>

                              {/* Ícono de visibilidad (antes estaba en una fila aparte) con tooltip en hover */}
                              <div className="relative group ml-10">
                                <button
                                  onClick={() =>
                                    openVisibilityModal(
                                      'week',
                                      week.name,
                                      week.visible !== false,
                                      week.publishDate,
                                      unit.id,
                                      week.id
                                    )
                                  }
                                  className="p-1.5 rounded border border-brand-gray-border/50 bg-brand-gray-bg/40 text-brand-gray-light hover:text-brand-blue"
                                  title="Configurar visibilidad"
                                >
                                  {weekStatus.status === 'visible' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                  ) : weekStatus.status === 'scheduled' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-purple-600">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008z" />
                                    </svg>
                                  ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5 text-red-500">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                  )}
                                </button>
                                {weekStatus.status === 'scheduled' && week.publishDate && (
                                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-medium text-white bg-gray-900 rounded-md opacity-0 group-hover:opacity-100 transition pointer-events-none whitespace-nowrap z-10">
                                    📅 {week.publishDate}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Status pill eliminado (ya no se muestra la fecha al lado de + Examen) */}
                          </div>

                          {/* Fila 3 eliminada (el ícono de visibilidad ya está en la fila 2) */}
                        </div>
                      </div>

                      {/* Week Content: Materials and Tasks */}
                      {!collapsedWeeks[week.id] && (
                        <div className="p-4 space-y-4 bg-surface">
                        {/* Materials List */}
                        <div className="space-y-2">
                          <p className="text-[9px] text-brand-gray-light uppercase font-bold tracking-wider">Recursos de Clase</p>
                          {!week.materials || week.materials.length === 0 ? (
                            <p className="text-[11px] text-brand-gray-light italic pl-2">No hay recursos subidos en esta semana.</p>
                          ) : (
                            week.materials.map((mat) => {
                              const matStatus = getItemVisibilityStatus(mat);
                              const isMatDimmed = matStatus.status === 'hidden' || matStatus.status === 'scheduled';
                              return (
                                <div
                                  key={mat.id}
                                  className={`flex justify-between items-center p-2.5 rounded-lg border border-brand-gray-border/40 hover:bg-brand-gray-bg/25 transition-colors ${
                                    isMatDimmed ? 'bg-red-50/10 opacity-75 font-normal' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-3">
                                    {mat.type === 'pdf' ? (
                                      <span className="w-7 h-7 rounded bg-red-100 text-red-600 flex items-center justify-center font-bold text-[10px] uppercase">PDF</span>
                                    ) : mat.type === 'video' ? (
                                      <span className="w-7 h-7 rounded bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px] uppercase">VID</span>
                                    ) : (
                                      <span className="w-7 h-7 rounded bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-[10px] uppercase">WEB</span>
                                    )}
                                    <div>
                                      <div className="flex-col space-y-1 items-center">
                                        <p className="text-sm font-bold text-brand-gray-dark">{mat.title}</p>
                                        {matStatus.status === 'scheduled' && (
                                          <span className="w-fit bg-purple-50 border border-purple-100 text-purple-600 text-[10px] md:text-xs px-2 py-[2px]  rounded flex items-center gap-0.5">📅 {matStatus.label}</span>
                                        )}
                                        {matStatus.status === 'hidden' && (
                                          <span className="w-fit bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-1 rounded">Oculto</span>
                                        )}
                                      </div>
                                      {mat.fileSize && <p className="text-[9px] text-brand-gray-light">{mat.fileSize}</p>}
                                    </div>
                                  </div>

                                  <div className="flex items-center space-x-3">
                                    <button
                                      onClick={() =>
                                        openVisibilityModal(
                                          'material',
                                          mat.title,
                                          mat.visible !== false,
                                          mat.publishDate,
                                          unit.id,
                                          week.id,
                                          mat.id
                                        )
                                      }
                                      className="text-brand-gray-light hover:text-brand-blue"
                                      title="Configurar visibilidad"
                                    >
                                      {matStatus.status === 'visible' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                      ) : matStatus.status === 'scheduled' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-purple-600">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008z" />
                                        </svg>
                                      ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-red-500">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                        </svg>
                                      )}
                                    </button>

                                    <a
                                      href={mat.url || '#'}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-xs text-blue-500 font-black hover:underline border-l border-brand-gray-border/60 pl-3"
                                    >
                                      {mat.type === 'link' ? 'Visitar' : 'Descargar'}
                                    </a>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Tasks List */}
                        <div className="space-y-2 pt-2 border-t border-brand-gray-border/30">
                          <p className="text-[9px] text-brand-gray-light uppercase font-bold tracking-wider">Actividades y Tareas</p>
                          {!week.tasks || week.tasks.length === 0 ? (
                            <p className="text-[11px] text-brand-gray-light italic pl-2">No hay tareas creadas para esta semana.</p>
                          ) : (
                            week.tasks.map((task) => {
                              const taskStatus = getItemVisibilityStatus(task);
                              const isTaskDimmed = taskStatus.status === 'hidden' || taskStatus.status === 'scheduled';
                              return (
                                <div
                                  key={task.id}
                                  className={`flex justify-between items-center p-3 border border-brand-gray-border rounded-lg bg-surface hover:border-brand-gray-light transition-colors ${
                                    isTaskDimmed ? 'bg-red-50/10 opacity-75 font-normal' : ''
                                  }`}
                                >
                                  <div className='space-y-4 md:space-y-2'>
                                    <div className="flex-col space-y-1 md:flex md:items-start items-center md:gap-0">
                                      <p className="text-sm md:text-sm font-bold text-brand-gray-dark">{task.title}</p>
                                      {taskStatus.status === 'hidden' && (
                                        <span className="w-fit bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-1 rounded">Oculto</span>
                                      )}
                                      {taskStatus.status === 'scheduled' && (
                                        <span className="w-fit bg-purple-50 border border-purple-100 text-purple-600 text-[10px] md:text-xs px-2 py-[2px] rounded md:flex md:justify-start items-center gap-0.5">📅 {taskStatus.label}</span>
                                      )}
                                    </div>
                                    <p className="text-[10px] text-brand-gray-light mt-0.5">Vence el: <span className='font-bold text-gray-50'>{task.dueDate}</span></p>
                                  </div>

                                  <div className="flex items-center space-x-3">
                                    <button
                                      onClick={() =>
                                        openVisibilityModal(
                                          'task',
                                          task.title,
                                          task.visible !== false,
                                          task.publishDate,
                                          unit.id,
                                          week.id,
                                          task.id
                                        )
                                      }
                                      className="text-brand-gray-light hover:text-brand-blue"
                                      title="Configurar visibilidad"
                                    >
                                      {taskStatus.status === 'visible' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                      ) : taskStatus.status === 'scheduled' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-purple-600">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008z" />
                                        </svg>
                                      ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-red-500">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                        </svg>
                                      )}
                                    </button>

                                    <button
                                      onClick={() => {
                                        setSelectedTask(task);
                                        setActiveTab('tasks');
                                      }}
                                      className="text-[10px] bg-brand-gray-bg hover:bg-brand-gray-border text-brand-gray-dark font-bold px-2.5 py-1 rounded transition-all border border-brand-gray-border"
                                    >
                                      Calificar ({task.submissions.length})
                                    </button>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Exams List */}
                        <div className="space-y-2 pt-2 border-t border-brand-gray-border/30">
                          <p className="text-[9px] text-brand-gray-light uppercase font-bold tracking-wider">Exámenes y Evaluaciones</p>
                          {!week.exams || week.exams.length === 0 ? (
                            <p className="text-[11px] text-brand-gray-light italic pl-2">No hay exámenes registrados en esta semana.</p>
                          ) : (
                            week.exams.map((exam) => {
                              const examStatus = getItemVisibilityStatus(exam);
                              const isExamDimmed = examStatus.status === 'hidden' || examStatus.status === 'scheduled';
                              return (
                                <div
                                  key={exam.id}
                                  className={`flex-col space-y-4 md:space-y-0 md:flex-row justify-between items-center p-3 border border-brand-gray-border rounded-lg bg-surface hover:border-brand-gray-light transition-colors ${
                                    isExamDimmed ? 'bg-red-50/10 opacity-75 font-normal' : ''
                                  }`}
                                >
                                  <div className="flex items-center space-x-3">
                                    <span className={`w-12 h-7 rounded text-[9px] font-bold uppercase tracking-wider flex items-center justify-center border ${
                                      exam.examType === 'physical'
                                        ? 'bg-amber-50 border-amber-200 text-amber-700'
                                        : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                                    }`}>
                                      {exam.examType === 'physical' ? 'Físico' : 'Digital'}
                                    </span>
                                    <div>
                                      <div className="flex space-y-1 items-center gap-2">
                                        <div className='flex-col md:space-y-1 justify-start'>
                                          <p className="text-sm font-bold text-brand-gray-dark">{exam.title}</p>
                                          {examStatus.status === 'hidden' && (
                                            <span className="w-fit bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-1 rounded">Oculto</span>
                                          )}
                                          {examStatus.status === 'scheduled' && (
                                            <span className="w-fit bg-purple-50 border border-purple-100 text-purple-600 text-[10px] px-2 py-[2px] rounded md:flex items-center gap-0.5">📅 {examStatus.label}</span>
                                          )}
                                        </div>
                                        <span className=" bg-brand-blue/5 border border-brand-blue/15 text-blue-500 text-[8px] md:text-[10px] px-1.5 rounded uppercase font-bold tracking-wide">
                                          {exam.category === 'parcial' ? 'Parcial' : 'Bimestral'}
                                        </span>
                                        
                                      </div>

                                      {/* 
                                      <div className="flex-col space-y-1 items-center">
                                        <p className="text-sm font-bold text-brand-gray-dark">{mat.title}</p>
                                        {matStatus.status === 'scheduled' && (
                                          <span className="w-fit bg-purple-50 border border-purple-100 text-purple-600 text-[10px] md:text-xs px-2 py-[2px]  rounded flex items-center gap-0.5">📅 {matStatus.label}</span>
                                        )}
                                        {matStatus.status === 'hidden' && (
                                          <span className="w-fit bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-1 rounded">Oculto</span>
                                        )}
                                      </div>
                                      */}
                                      <p className="text-[10px] text-brand-gray-light mt-0.5">
                                        Fecha del Examen: <span className='font-black text-gray-100'>{exam.dueDate}</span>
                                        {exam.examType === 'digital' && exam.questions && ` • ${exam.questions.length} preguntas`}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex justify-end items-center space-x-3">
                                    <button
                                      onClick={() =>
                                        openVisibilityModal(
                                          'exam',
                                          exam.title,
                                          exam.visible !== false,
                                          exam.publishDate,
                                          unit.id,
                                          week.id,
                                          exam.id
                                        )
                                      }
                                      className="text-brand-gray-light hover:text-brand-blue"
                                      title="Configurar visibilidad"
                                    >
                                      {examStatus.status === 'visible' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                      ) : examStatus.status === 'scheduled' ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-purple-600">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008z" />
                                        </svg>
                                      ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-red-500">
                                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                        </svg>
                                      )}
                                    </button>

                                    <button
                                      onClick={() => handleStartEditExam(unit.id, week.id, exam)}
                                      className="text-[10px] bg-brand-blue/5 hover:bg-brand-blue/10 text-brand-blue font-bold px-2.5 py-1 rounded-xl transition-all border border-brand-blue/15"
                                    >
                                      Editar
                                    </button>
                                    <button
                                      onClick={() => {
                                        setActiveExamToGrade({
                                          unitId: unit.id,
                                          weekId: week.id,
                                          examId: exam.id,
                                        });
                                      }}
                                      className="text-[10px] bg-brand-gray-bg hover:bg-brand-gray-border text-brand-gray-dark font-bold px-2.5 py-1 rounded-xl transition-all border border-brand-gray-border"
                                    >
                                      Gestionar Notas
                                    </button>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    );
  })}
</div>
  );
};

export default ClassroomContentTab;