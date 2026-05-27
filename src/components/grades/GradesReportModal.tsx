import React from 'react';
import Modal from '../ui/Modal';
import type { GradeRecord } from './GradesTable';
import { useTenant } from '../../context/TenantContext';

interface GradesReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: GradeRecord;
  selectedGradeName: string;
  selectedSectionName: string;
  selectedPeriod: 'B1' | 'B2' | 'B3' | 'B4' | 'Annual';
  setSelectedPeriod: (period: 'B1' | 'B2' | 'B3' | 'B4' | 'Annual') => void;
  coursesList: { id: string; name: string }[];
  getGradesForStudentCourseBimester: (
    studentId: string,
    courseId: string,
    bimester: 'B1' | 'B2' | 'B3' | 'B4' | 'Annual'
  ) => GradeRecord;
  calculateFinalAverage: (record: GradeRecord) => number;
  handlePrintBoleta: () => void;
  currentYear: number;
}

const GradesReportModal: React.FC<GradesReportModalProps> = ({
  isOpen,
  onClose,
  student,
  selectedGradeName,
  selectedSectionName,
  selectedPeriod,
  setSelectedPeriod,
  coursesList,
  getGradesForStudentCourseBimester,
  calculateFinalAverage,
  handlePrintBoleta,
  currentYear,
}) => {
  const { tenantInfo } = useTenant();
  const isTrimester = tenantInfo.periodType === 'trimestre';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Boleta Consolidada - ${student.studentName}`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Header student profile in boleta */}
        <div className="bg-brand-gray-bg/30 border border-brand-gray-border p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h4 className="font-bold text-brand-gray-dark text-base">{student.studentName}</h4>
            <p className="text-xs text-brand-gray-light mt-0.5">
              Grado: {selectedGradeName} • Sección: {selectedSectionName}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-xs text-brand-gray-light uppercase font-bold tracking-wider block">
              Periodo Lectivo
            </span>
            <span className="font-bold text-sm text-brand-gray-dark">
              {currentYear} - {
                selectedPeriod === 'B1' ? (isTrimester ? 'Trimestre I' : 'Bimestre I') :
                selectedPeriod === 'B2' ? (isTrimester ? 'Trimestre II' : 'Bimestre II') :
                selectedPeriod === 'B3' ? (isTrimester ? 'Trimestre III' : 'Bimestre III') :
                selectedPeriod === 'B4' ? 'Bimestre IV' : 'Consolidado Anual'
              }
            </span>
          </div>
        </div>

        {/* Period Switcher tabs */}
        <div className="flex justify-center">
          <div className="bg-brand-gray-bg/40 border border-brand-gray-border/60 p-1 rounded-xl flex w-full max-w-xl justify-between gap-1 shadow-sm">
            {(isTrimester
              ? [
                  { id: 'B1', label: '1° Trim' },
                  { id: 'B2', label: '2° Trim' },
                  { id: 'B3', label: '3° Trim' },
                  { id: 'Annual', label: 'Consolidado Anual' }
                ]
              : [
                  { id: 'B1', label: '1° Bim' },
                  { id: 'B2', label: '2° Bim' },
                  { id: 'B3', label: '3° Bim' },
                  { id: 'B4', label: '4° Bim' },
                  { id: 'Annual', label: 'Consolidado Anual' }
                ]
            ).map((period) => {
              const isActive = selectedPeriod === period.id;
              return (
                <button
                  key={period.id}
                  type="button"
                  onClick={() => setSelectedPeriod(period.id)}
                  className={`flex-1 py-1.5 px-2.5 text-xs font-bold rounded-lg transition-all ${
                    isActive
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'text-brand-gray-light hover:text-brand-gray-dark hover:bg-brand-gray-bg/50'
                  }`}
                >
                  {period.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Matrix of all courses */}
        <div className="border border-brand-gray-border rounded-lg overflow-hidden">
          {selectedPeriod !== 'Annual' ? (
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-gray-bg/40 border-b border-brand-gray-border text-[11px] font-bold text-brand-gray-light uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Asignatura</th>
                  <th className="py-3 px-4 text-center w-20">Tarea 1</th>
                  <th className="py-3 px-4 text-center w-20">Tarea 2</th>
                  <th className="py-3 px-4 text-center w-20">Parcial</th>
                  <th className="py-3 px-4 text-center w-20">{isTrimester ? 'Trimestral' : 'Bimestral'}</th>
                  <th className="py-3 px-4 text-center w-24 font-bold">Promedio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-border">
                {coursesList.map((course) => {
                  const record = getGradesForStudentCourseBimester(student.studentId, course.id, selectedPeriod);
                  const average = calculateFinalAverage(record);
                  return (
                    <tr key={course.id} className="hover:bg-brand-gray-bg/5 transition-colors">
                      <td className="py-3 px-4 font-bold text-brand-gray-dark">{course.name}</td>
                      <td className="py-3 px-4 text-center">{record.tarea1}</td>
                      <td className="py-3 px-4 text-center">{record.tarea2}</td>
                      <td className="py-3 px-4 text-center">{record.examenParcial}</td>
                      <td className="py-3 px-4 text-center">{record.examenBimestral}</td>
                      <td className="py-3 px-4 text-center font-bold text-brand-blue">{average.toFixed(1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-sm animate-in fade-in duration-300">
              <thead className="bg-brand-gray-bg/40 border-b border-brand-gray-border text-[11px] font-bold text-brand-gray-light uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Asignatura</th>
                  <th className="py-3 px-4 text-center w-24">{isTrimester ? '1° Trimestre' : '1° Bimestre'}</th>
                  <th className="py-3 px-4 text-center w-24">{isTrimester ? '2° Trimestre' : '2° Bimestre'}</th>
                  <th className="py-3 px-4 text-center w-24">{isTrimester ? '3° Trimestre' : '3° Bimestre'}</th>
                  {!isTrimester && <th className="py-3 px-4 text-center w-24">4° Bimestre</th>}
                  <th className="py-3 px-4 text-center w-28 font-bold">Promedio Anual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-gray-border">
                {coursesList.map((course) => {
                  const r1 = getGradesForStudentCourseBimester(student.studentId, course.id, 'B1');
                  const r2 = getGradesForStudentCourseBimester(student.studentId, course.id, 'B2');
                  const r3 = getGradesForStudentCourseBimester(student.studentId, course.id, 'B3');
                  const r4 = !isTrimester ? getGradesForStudentCourseBimester(student.studentId, course.id, 'B4') : null;

                  const a1 = calculateFinalAverage(r1);
                  const a2 = calculateFinalAverage(r2);
                  const a3 = calculateFinalAverage(r3);
                  const a4 = r4 ? calculateFinalAverage(r4) : 0;

                  const annualAvg = isTrimester ? (a1 + a2 + a3) / 3 : (a1 + a2 + a3 + a4) / 4;

                  return (
                    <tr key={course.id} className="hover:bg-brand-gray-bg/5 transition-colors">
                      <td className="py-3 px-4 font-bold text-brand-gray-dark">{course.name}</td>
                      <td className="py-3 px-4 text-center text-brand-gray-dark font-medium">{a1.toFixed(1)}</td>
                      <td className="py-3 px-4 text-center text-brand-gray-dark font-medium">{a2.toFixed(1)}</td>
                      <td className="py-3 px-4 text-center text-brand-gray-dark font-medium">{a3.toFixed(1)}</td>
                      {!isTrimester && <td className="py-3 px-4 text-center text-brand-gray-dark font-medium">{a4.toFixed(1)}</td>}
                      <td className="py-3 px-4 text-center font-bold text-emerald-600 bg-emerald-500/5">
                        {annualAvg.toFixed(1)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Actions: Print and Close */}
        <div className="flex justify-end gap-3 pt-4 border-t border-brand-gray-border">
          <button
            type="button"
            onClick={onClose}
            className="border border-brand-gray-border bg-surface text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-semibold transition-colors"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={handlePrintBoleta}
            className="bg-brand-gray-dark hover:bg-black text-white px-4 py-2 rounded text-sm font-semibold transition-colors flex items-center shadow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4 mr-2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.72 13.82l-.24.24c-1.31 1.31-3.44 1.31-4.75 0L1.5 13.82M6.72 13.82L15 5.54a2.24 2.24 0 113.16 3.16L9.88 17M6.72 13.82L9.88 17m0 0l.24-.24c1.31-1.31 1.31-3.44 0-4.75L6.72 13.82zm3.16 3.18L17 8.66m-1.5 11.25H21M17 19.91l.24-.24c.73-.73.73-1.92 0-2.65L15 15"
              />
            </svg>
            Imprimir Boleta
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default GradesReportModal;
