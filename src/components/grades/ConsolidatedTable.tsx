import React, { useState } from 'react';
import type { GradeRecord } from './GradesTable';
import AvatarInitials from '../ui/AvatarInitials';
import { useTenant } from '../../context/TenantContext';

interface ConsolidatedTableProps {
  coursesList: { id: string; name: string }[];
  students: { studentId: string; studentName: string }[];
  getGradesForStudentCourseBimester: (
    studentId: string,
    courseId: string,
    bimester: 'B1' | 'B2' | 'B3' | 'B4' | 'Annual'
  ) => GradeRecord;
  calculateFinalAverage: (record: GradeRecord) => number;
  onOpenReportCard: (student: GradeRecord) => void;
}

const ConsolidatedTable: React.FC<ConsolidatedTableProps> = ({
  coursesList,
  students,
  getGradesForStudentCourseBimester,
  calculateFinalAverage,
  onOpenReportCard,
}) => {
  const { tenantInfo } = useTenant();
  const isTrimester = tenantInfo.periodType === 'trimestre';
  
  const [activePeriod, setActivePeriod] = useState<'B1' | 'B2' | 'B3' | 'B4' | 'Annual'>('B1');

  // If trimester and activePeriod is B4, force it to B1
  React.useEffect(() => {
    if (isTrimester && activePeriod === 'B4') {
      setActivePeriod('B1');
    }
  }, [isTrimester, activePeriod]);

  const periods = isTrimester
    ? [
        { id: 'B1' as const, label: '1° Trimestre' },
        { id: 'B2' as const, label: '2° Trimestre' },
        { id: 'B3' as const, label: '3° Trimestre' },
        { id: 'Annual' as const, label: 'Consolidado Anual' }
      ]
    : [
        { id: 'B1' as const, label: '1° Bimestre' },
        { id: 'B2' as const, label: '2° Bimestre' },
        { id: 'B3' as const, label: '3° Bimestre' },
        { id: 'B4' as const, label: '4° Bimestre' },
        { id: 'Annual' as const, label: 'Consolidado Anual' }
      ];

  const getStudentCourseScore = (studentId: string, courseId: string) => {
    if (activePeriod !== 'Annual') {
      const rec = getGradesForStudentCourseBimester(studentId, courseId, activePeriod);
      return calculateFinalAverage(rec);
    } else {
      const r1 = getGradesForStudentCourseBimester(studentId, courseId, 'B1');
      const r2 = getGradesForStudentCourseBimester(studentId, courseId, 'B2');
      const r3 = getGradesForStudentCourseBimester(studentId, courseId, 'B3');
      const r4 = !isTrimester ? getGradesForStudentCourseBimester(studentId, courseId, 'B4') : null;

      const a1 = calculateFinalAverage(r1);
      const a2 = calculateFinalAverage(r2);
      const a3 = calculateFinalAverage(r3);
      const a4 = r4 ? calculateFinalAverage(r4) : 0;

      return isTrimester ? (a1 + a2 + a3) / 3 : (a1 + a2 + a3 + a4) / 4;
    }
  };

  return (
    <div className="bg-surface border border-brand-gray-border rounded-xl shadow-sm overflow-hidden space-y-4">
      {/* Header and Period Filter */}
      <div className="p-5 border-b border-brand-gray-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-brand-gray-bg/10">
        <div>
          <h3 className="font-bold text-brand-gray-dark text-base">
            Consolidado General de Calificaciones
          </h3>
          <p className="text-xs text-brand-gray-light mt-1">
            Visualización general de promedios de todos los cursos para la sección activa.
          </p>
        </div>
        
        {/* Period tabs switcher */}
        <div className="bg-brand-gray-bg/40 border border-brand-gray-border/60 p-1 rounded-xl flex gap-1 shadow-inner w-full md:w-auto overflow-x-auto">
          {periods.map((p) => {
            const isActive = activePeriod === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePeriod(p.id)}
                className={`py-1.5 px-3.5 text-xs font-bold rounded-lg transition-all flex-1 md:flex-none text-center whitespace-nowrap ${
                  isActive
                    ? 'bg-brand-blue text-white shadow-sm'
                    : 'text-brand-gray-light hover:text-brand-gray-dark hover:bg-brand-gray-bg/50'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Spreadsheet grid */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap border-separate border-spacing-0">
          <thead className="bg-brand-gray-bg/30 text-[11px] font-bold text-brand-gray-light uppercase tracking-wider">
            <tr>
              <th className="py-4 px-6 border-b border-brand-gray-border sticky left-0 bg-[#f9fafb] z-20 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.08)] min-w-[200px]">
                Estudiante
              </th>
              {coursesList.map((course) => (
                <th key={course.id} className="py-4 px-4 text-center border-b border-brand-gray-border min-w-[125px] max-w-[150px] normal-case font-bold">
                  <div className="truncate w-full" title={course.name}>
                    {course.name}
                  </div>
                </th>
              ))}
              <th className="py-4 px-6 text-center font-bold border-b border-brand-gray-border sticky right-[130px] bg-[#f9fafb] z-20 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.08)] min-w-[110px] max-w-[110px]">
                Prom. General
              </th>
              <th className="py-4 px-6 text-center border-b border-brand-gray-border sticky right-0 bg-[#f9fafb] z-20 shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.08)] min-w-[130px] max-w-[130px]">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-gray-border/60">
            {students.map((student) => {
              // Calculate grades for all courses
              const courseScores = coursesList.map((c) => ({
                courseId: c.id,
                score: getStudentCourseScore(student.studentId, c.id)
              }));

              // General average (average of all courses)
              const sum = courseScores.reduce((acc, c) => acc + c.score, 0);
              const generalAverage = Math.round((sum / coursesList.length) * 10) / 10;

              return (
                <tr key={student.studentId} className="hover:bg-[#f9fafb] transition-colors group">
                  <td className="py-3 px-6 border-b border-brand-gray-border sticky left-0 bg-white group-hover:bg-[#f3f4f6] z-10 transition-colors shadow-[2px_0_5px_-2px_rgba(0,0,0,0.08)] min-w-[200px]">
                    <div className="flex items-center space-x-3">
                      <AvatarInitials firstName={student.studentName} lastName="" />
                      <span className="font-bold text-brand-gray-dark">{student.studentName}</span>
                    </div>
                  </td>

                  {courseScores.map((cs) => (
                    <td key={cs.courseId} className="py-3 px-4 text-center border-b border-brand-gray-border bg-white group-hover:bg-[#f9fafb] transition-colors">
                      <span
                        className={`text-sm font-semibold px-2 py-0.5 rounded ${
                          cs.score >= 11
                            ? 'text-brand-gray-dark'
                            : 'text-red-500 font-bold bg-red-500/5'
                        }`}
                      >
                        {cs.score.toFixed(1)}
                      </span>
                    </td>
                  ))}

                  <td className="py-3 px-6 text-center border-b border-brand-gray-border sticky right-[130px] bg-[#fafbfc] group-hover:bg-[#eef1f4] z-10 transition-colors shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.08)] min-w-[110px] max-w-[110px]">
                    <span
                      className={`inline-block text-sm font-bold px-3 py-1 rounded-full ${
                        generalAverage >= 11
                          ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                          : 'bg-red-500/10 text-red-500 border border-red-500/20'
                      }`}
                    >
                      {generalAverage.toFixed(1)}
                    </span>
                  </td>

                  <td className="py-3 px-6 text-center border-b border-brand-gray-border sticky right-0 bg-white group-hover:bg-[#f3f4f6] z-10 transition-colors shadow-[-2px_0_5px_-2px_rgba(0,0,0,0.08)] min-w-[130px] max-w-[130px]">
                    <button
                      type="button"
                      onClick={() => {
                        // Pass a mock GradeRecord with the student info so the modal knows who they are
                        const dummyRecord: GradeRecord = {
                          studentId: student.studentId,
                          studentName: student.studentName,
                          tarea1: 0,
                          tarea2: 0,
                          examenParcial: 0,
                          examenBimestral: 0
                        };
                        onOpenReportCard(dummyRecord);
                      }}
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

export default ConsolidatedTable;
