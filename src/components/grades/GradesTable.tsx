import React from 'react';
import AvatarInitials from '../ui/AvatarInitials';
import { useTenant } from '../../context/TenantContext';

export interface GradeRecord {
  studentId: string;
  studentName: string;
  tarea1: number;
  tarea2: number;
  examenParcial: number;
  examenBimestral: number;
}

interface GradesTableProps {
  courseName: string;
  currentGrades: GradeRecord[];
  calculateFinalAverage: (record: GradeRecord) => number;
  onOpenReportCard: (student: GradeRecord) => void;
}

const GradesTable: React.FC<GradesTableProps> = ({
  courseName,
  currentGrades,
  calculateFinalAverage,
  onOpenReportCard,
}) => {
  const { tenantInfo } = useTenant();
  const weights = tenantInfo.gradeWeights || { tareas: 20, practicas: 20, examenMensual: 30, examenBimestral: 30 };

  return (
    <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm overflow-hidden">
      <div className="p-4 bg-brand-gray-bg/30 border-b border-brand-gray-border flex justify-between items-center">
        <h3 className="font-bold text-brand-gray-dark text-sm">
          Acta de Evaluación Directa - {courseName}
        </h3>
        <span className="text-xs text-brand-gray-light font-semibold">
          Registro oficial de calificaciones (Solo Lectura)
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-brand-gray-bg/40 border-b border-brand-gray-border text-[11px] font-bold text-brand-gray-light uppercase tracking-wider">
            <tr>
              <th className="py-4 px-6">Estudiante</th>
              <th className="py-4 px-4 text-center w-28">Prom. Tareas ({weights.tareas}%)</th>
              <th className="py-4 px-4 text-center w-28">Prom. Prácticas ({weights.practicas}%)</th>
              <th className="py-4 px-4 text-center w-28">Exam. Mensual ({weights.examenMensual}%)</th>
              <th className="py-4 px-4 text-center w-28">Exam. {tenantInfo.periodType === 'trimestre' ? 'Trimestral' : 'Bimestral'} ({weights.examenBimestral}%)</th>
              <th className="py-4 px-6 text-center w-28">Promedio Final</th>
              <th className="py-4 px-6 text-center w-32">Boleta General</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gray-border">
            {currentGrades.map((student) => {
              const average = calculateFinalAverage(student);
              return (
                <tr key={student.studentId} className="hover:bg-brand-gray-bg/20 transition-colors group">
                  <td className="py-3 px-6">
                    <div className="flex items-center space-x-3">
                      <AvatarInitials firstName={student.studentName} lastName="" />
                      <span className="font-bold text-brand-gray-dark">{student.studentName}</span>
                    </div>
                  </td>

                  {/* Notas estáticas de solo lectura */}
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-semibold ${student.tarea1 >= 11 ? 'text-brand-gray-dark' : 'text-red-500 font-bold bg-red-500/5 px-2 py-0.5 rounded'}`}>
                      {student.tarea1}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-semibold ${student.tarea2 >= 11 ? 'text-brand-gray-dark' : 'text-red-500 font-bold bg-red-500/5 px-2 py-0.5 rounded'}`}>
                      {student.tarea2}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-semibold ${student.examenParcial >= 11 ? 'text-brand-gray-dark' : 'text-red-500 font-bold bg-red-500/5 px-2 py-0.5 rounded'}`}>
                      {student.examenParcial}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-sm font-semibold ${student.examenBimestral >= 11 ? 'text-brand-gray-dark' : 'text-red-500 font-bold bg-red-500/5 px-2 py-0.5 rounded'}`}>
                      {student.examenBimestral}
                    </span>
                  </td>

                  <td className="py-3 px-6 text-center">
                    <span
                      className={`inline-block text-sm font-bold px-3 py-1 rounded-full ${
                        average >= 11
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                          : 'bg-red-500/10 text-red-500 border border-red-500/20'
                      }`}
                    >
                      {average}
                    </span>
                  </td>

                  <td className="py-3 px-6 text-center">
                    <button
                      type="button"
                      onClick={() => onOpenReportCard(student)}
                      className="text-xs bg-brand-gray-bg border border-brand-gray-border text-brand-gray-dark font-bold px-3 py-1.5 rounded hover:bg-brand-gray-border transition-colors flex items-center justify-center mx-auto"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4 mr-1"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9z"
                        />
                      </svg>
                      Ver Boleta
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GradesTable;
