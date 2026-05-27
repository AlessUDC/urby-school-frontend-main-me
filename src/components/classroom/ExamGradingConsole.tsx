import type { Exam, ExamSubmission } from '../../pages/VirtualClassroom';

interface ExamGradingConsoleProps {
  activeExam: Exam;
  onClose: () => void;
  onUpdateGrade: (studentId: string, gradeStr: string, feedbackStr: string) => void;
  onSave: (e: React.FormEvent) => void;
}

const ExamGradingConsole: React.FC<ExamGradingConsoleProps> = ({
  activeExam,
  onClose,
  onUpdateGrade,
  onSave
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Panel */}
      <div className="bg-surface border border-brand-gray-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center p-2 rounded-xl bg-brand-gray-bg hover:bg-brand-gray-border border border-brand-gray-border text-brand-gray-dark hover:text-brand-blue transition-all"
            title="Volver a la planificación"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-brand-blue font-bold uppercase tracking-wider block">Gestión de Notas de Examen</span>
              <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${
                activeExam.examType === 'physical' 
                  ? 'bg-amber-50 border-amber-200 text-amber-700' 
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
              }`}>
                {activeExam.examType === 'physical' ? 'Examen Físico (Papel)' : 'Examen Digital (PC)'}
              </span>
            </div>
            <h4 className="font-bold text-brand-gray-dark text-base mt-0.5">
              {activeExam.title}
            </h4>
          </div>
        </div>
        <div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-bold bg-brand-blue text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
          >
            Finalizar y Sincronizar
          </button>
        </div>
      </div>

      {/* Explanatory notes */}
      <div className="bg-surface border border-brand-gray-border rounded-xl p-5 shadow-sm space-y-4">
        <div>
          <h5 className="font-bold text-brand-gray-dark text-sm">Instrucciones / Configuración del Docente:</h5>
          <p className="text-xs text-brand-gray-light mt-1.5 leading-relaxed">
            {activeExam.examType === 'physical' 
              ? 'Este examen se realiza de forma presencial en papel. Ingrese las calificaciones numéricas (0-20) y la retroalimentación de cada alumno en las casillas a continuación. El promedio ponderado se recalculará automáticamente.'
              : 'Examen digital resuelto por computadora. El sistema pre-califica las preguntas de opción múltiple automáticamente. Puede calificar manualmente las preguntas abiertas haciendo clic en "Revisar Examen".'}
          </p>
        </div>

        {/* Submissions table form */}
        <form onSubmit={onSave} className="space-y-4 pt-3">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse dark:text-brand-gray-light">
              <thead>
                <tr className="border-b border-brand-gray-border dark:border-brand-gray-border/40 text-[10px] uppercase font-bold text-brand-gray-light tracking-wider bg-brand-gray-bg/30 dark:bg-brand-gray-bg/10">
                  <th className="py-3 px-4">Alumno</th>
                  <th className="py-3 px-4 w-40">Estado de Entrega</th>
                  <th className="py-3 px-4 w-32">Nota (0-20)</th>
                  <th className="py-3 px-4">Retroalimentación / Comentarios</th>
                  {activeExam.examType === 'digital' && <th className="py-3 px-4 w-36 text-center">Acción</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-border/60 dark:divide-brand-gray-border/30">
                {activeExam.submissions.map((sub: ExamSubmission) => (
                  <tr key={sub.id} className="hover:bg-brand-gray-bg/15 dark:hover:bg-brand-gray-bg/5 transition-colors">
                    <td className="py-4 px-4 font-bold text-brand-gray-dark dark:text-brand-gray-light">{sub.studentName}</td>
                    <td className="py-4 px-4">
                      {activeExam.examType === 'physical' ? (
                        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold px-2 py-0.5 rounded uppercase">Presencial</span>
                      ) : (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase border ${
                          sub.status === 'Calificado' 
                            ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                            : 'bg-amber-50 border-amber-100 text-amber-700'
                        }`}>
                          {sub.status}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                        <input
                          type="number"
                          min="0"
                          max="20"
                          value={sub.grade ?? ''}
                          onChange={(e) => onUpdateGrade(sub.studentId, e.target.value, sub.feedback || '')}
                          disabled={activeExam.examType === 'digital'}
                          placeholder="--"
                          className="w-20 h-10 px-3 rounded-lg border border-brand-gray-border dark:border-brand-gray-border/40 bg-surface dark:bg-brand-gray-bg/10 text-center font-bold text-sm text-brand-gray-dark dark:text-brand-gray-light focus:ring-4 focus:ring-brand-blue/15 focus:border-brand-blue outline-none transition-all disabled:bg-brand-gray-bg/50 dark:disabled:bg-brand-gray-bg/20 disabled:text-brand-gray-light"
                        />
                    </td>
                    <td className="py-4 px-4">
                      <input
                        type="text"
                        value={sub.feedback ?? ''}
                        onChange={(e) => onUpdateGrade(sub.studentId, sub.grade !== null ? String(sub.grade) : '', e.target.value)}
                        disabled={activeExam.examType === 'digital'}
                        placeholder="Ej. Muy buen examen o falta repasar..."
                        className="w-full h-10 px-3 rounded-lg border border-brand-gray-border dark:border-brand-gray-border/40 bg-surface dark:bg-brand-gray-bg/10 text-xs text-brand-gray-dark dark:text-brand-gray-light focus:ring-4 focus:ring-brand-blue/15 focus:border-brand-blue outline-none transition-all disabled:bg-brand-gray-bg/50 dark:disabled:bg-brand-gray-bg/20 disabled:text-brand-gray-light"
                      />
                    </td>
                    {activeExam.examType === 'digital' && (
                      <td className="py-4 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            const mockGrades = [18, 15, 12, 20];
                            const randomGrade = mockGrades[Math.floor(Math.random() * mockGrades.length)];
                            onUpdateGrade(sub.studentId, String(randomGrade), 'Calificación automática del examen digital.');
                            alert(`Se revisó el examen digital de ${sub.studentName}. Nota autocalculada: ${randomGrade}/20`);
                          }}
                          className="text-xs bg-brand-gray-bg border border-brand-gray-border hover:bg-brand-blue hover:text-white px-3 py-1.5 rounded-xl font-bold transition-all text-brand-gray-dark"
                        >
                          Revisar Examen
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExamGradingConsole;
