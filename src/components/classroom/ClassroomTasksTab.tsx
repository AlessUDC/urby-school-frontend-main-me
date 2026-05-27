import React from 'react';
import type { ClassroomCourse, Task } from '../../pages/VirtualClassroom';

interface ClassroomTasksTabProps {
  activeCourse: ClassroomCourse;
  selectedTask: Task | null;
  setSelectedTask: (task: Task | null) => void;
  setIsAddTaskOpen: (open: boolean) => void;
  setActiveTab: (tab: 'content' | 'tasks' | 'announcements') => void;
  setSelectedSubmission: (submission: any) => void;
  setTempGrade: (grade: string) => void;
  setTempFeedback: (feedback: string) => void;
  setIsGradingModalOpen: (open: boolean) => void;
}

const ClassroomTasksTab: React.FC<ClassroomTasksTabProps> = ({
  activeCourse,
  selectedTask,
  setSelectedTask,
  setIsAddTaskOpen,
  setActiveTab,
  setSelectedSubmission,
  setTempGrade,
  setTempFeedback,
  setIsGradingModalOpen,
}) => {
  return (
    <div className="space-y-6">
      {/* Header Sub-tab */}
      <div className="bg-surface border border-brand-gray-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          {selectedTask && (
            <button
              onClick={() => setSelectedTask(null)}
              className="flex items-center justify-center p-2 rounded-xl bg-brand-gray-bg hover:bg-brand-gray-border border border-brand-gray-border text-brand-gray-dark hover:text-brand-blue transition-all"
              title="Volver a la lista de tareas"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </button>
          )}
          <div>
            {selectedTask && (
              <span className="text-[10px] text-brand-blue font-bold uppercase tracking-wider block">Calificación de Tarea</span>
            )}
            <h4 className="font-bold text-brand-gray-dark text-base">
              {selectedTask ? selectedTask.title : 'Seleccione una Tarea para Calificar'}
            </h4>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={() => setIsAddTaskOpen(true)}
            className="bg-brand-blue hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm"
          >
            + Nueva Tarea
          </button>
          {selectedTask && (
            <button
              onClick={() => {
                setSelectedTask(null);
                setActiveTab('content');
              }}
              className="text-xs font-semibold text-brand-gray-light hover:text-brand-gray-dark bg-brand-gray-bg border border-brand-gray-border px-4 py-2.5 rounded-xl transition-colors"
            >
              Volver a Material
            </button>
          )}
        </div>
      </div>

      {/* If no task selected, show catalog of tasks */}
      {!selectedTask ? (
        <div className="bg-surface border border-brand-gray-border rounded-lg divide-y divide-brand-gray-border shadow-sm">
          <div className="p-4 bg-brand-gray-bg/25">
            <p className="text-xs font-bold text-brand-gray-light uppercase tracking-wider">Catálogo General de Actividades Evaluativas</p>
          </div>
          {activeCourse.units.flatMap((u) =>
            (u.weeks || []).flatMap((w) =>
              (w.tasks || []).map((t) => ({ ...t, unitName: `${u.name} - ${w.name}` }))
            )
          ).length === 0 ? (
            <div className="p-6 text-center text-xs text-brand-gray-light italic">No hay tareas publicadas en este curso todavía.</div>
          ) : (
            activeCourse.units
              .flatMap((u) =>
                (u.weeks || []).flatMap((w) =>
                  (w.tasks || []).map((t) => ({ ...t, unitName: `${u.name} - ${w.name}` }))
                )
              )
              .map((task) => (
                <div key={task.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-12 hover:bg-brand-gray-bg/10 transition-colors">
                  <div>
                    <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest">{task.unitName}</span>
                    <h5 className="font-bold text-brand-gray-dark text-lg mt-5">{task.title}</h5>
                    <p className="text-sm text-brand-gray-light mt-0.5">
                      Límite de entrega: {''}
                      <span className='font-black'>{task.dueDate}</span>
                    </p>
                  </div>

                  <div className="w-full flex justify-between items-center space-x-4">
                    <div className="text-center md:text-right">
                      <span className="block text-sm font-bold text-brand-gray-dark">{task.submissions.length}</span>
                      <span className="text-[9px] text-brand-gray-light uppercase font-bold tracking-wider">Entregas</span>
                    </div>
                    <button
                      onClick={() => setSelectedTask(task as any)}
                      className="bg-brand-blue hover:bg-blue-700 text-white text-[13px] font-bold px-3 py-1.5 rounded transition-colors"
                    >
                      Gestionar Notas
                    </button>
                  </div>
                </div>
              ))
          )}
        </div>
      ) : (
        /* If a task is selected, show list of student submissions */
        <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm overflow-hidden animate-in fade-in duration-300">
          <div className="p-6 border-b border-brand-gray-border">
            <h5 className="font-bold text-brand-gray-dark text-sm">Instrucciones de Tarea:</h5>
            <p className="text-sm text-brand-gray-light mt-2 bg-brand-gray-bg/40 p-4 rounded border border-brand-gray-border">{selectedTask.description}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-gray-bg/40 border-b border-brand-gray-border text-[11px] font-bold text-brand-gray-light uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-6">Estudiante</th>
                  <th className="py-3 px-6">Entregado</th>
                  <th className="py-3 px-6">Archivo</th>
                  <th className="py-3 px-6">Calificación</th>
                  <th className="py-3 px-6 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-border">
                {selectedTask.submissions.length > 0 ? (
                  selectedTask.submissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-brand-gray-bg/30 transition-colors">
                      <td className="py-4 px-6 font-bold text-brand-gray-dark">{sub.studentName}</td>
                      <td className="py-4 px-6 text-xs text-brand-gray-light">{sub.submittedDate}</td>
                      <td className="py-4 px-6">
                        <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-blue-600 hover:underline font-bold">
                          {sub.fileName}
                        </a>
                      </td>
                      <td className="py-4 px-6">
                        {sub.grade !== null ? (
                          <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded ${
                            sub.grade >= 11
                              ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                              : 'bg-red-500/10 text-red-500 border border-red-500/20'
                          }`}>
                            {sub.grade} / 20
                          </span>
                        ) : (
                          <span className="bg-amber-500/10 text-amber-500 text-xs font-bold px-2 py-0.5 rounded border border-amber-500/20">
                            Pendiente
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => {
                            setSelectedSubmission(sub);
                            setTempGrade(sub.grade !== null ? sub.grade.toString() : '');
                            setTempFeedback(sub.feedback || '');
                            setIsGradingModalOpen(true);
                          }}
                          className="text-xs bg-brand-blue text-white font-bold px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                        >
                          {sub.grade !== null ? 'Editar Nota' : 'Calificar'}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-xs text-brand-gray-light italic">
                      Ningún alumno ha enviado su entrega para esta tarea.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassroomTasksTab;
