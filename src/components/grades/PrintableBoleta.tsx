import React from 'react';
import PrintableHeader from '../shared/PrintableHeader';
import type { GradeRecord } from './GradesTable';
import { useTenant } from '../../context/TenantContext';

interface PrintableBoletaProps {
  student: GradeRecord;
  selectedGradeName: string;
  selectedSectionName: string;
  selectedLevel: string;
  selectedPeriod: 'B1' | 'B2' | 'B3' | 'B4' | 'Annual';
  coursesList: { id: string; name: string }[];
  getGradesForStudentCourseBimester: (
    studentId: string,
    courseId: string,
    bimester: 'B1' | 'B2' | 'B3' | 'B4' | 'Annual'
  ) => GradeRecord;
  calculateFinalAverage: (record: GradeRecord) => number;
  currentYear: number;
}

const PrintableBoleta: React.FC<PrintableBoletaProps> = ({
  student,
  selectedGradeName,
  selectedSectionName,
  selectedLevel,
  selectedPeriod,
  coursesList,
  getGradesForStudentCourseBimester,
  calculateFinalAverage,
  currentYear,
}) => {
  const { tenantInfo } = useTenant();
  const isTrimester = tenantInfo.periodType === 'trimestre';

  const periodLabel =
    selectedPeriod === 'B1' ? (isTrimester ? 'Trimestre I' : 'Bimestre I') :
    selectedPeriod === 'B2' ? (isTrimester ? 'Trimestre II' : 'Bimestre II') :
    selectedPeriod === 'B3' ? (isTrimester ? 'Trimestre III' : 'Bimestre III') :
    selectedPeriod === 'B4' ? 'Bimestre IV' : 'Consolidado Anual';

  const docNumber = `BOL-${currentYear}-${student.studentId.padStart(4, '0')}`;

  return (
    <div className="hidden print:block bg-white text-black p-10 font-serif w-full max-w-3xl mx-auto border-2 border-gray-800 leading-relaxed">
      {/* Membrete Oficial Compartido */}
      <PrintableHeader
        title="BOLETA DE CALIFICACIONES"
        documentNumber={docNumber}
        subtitle="Reporte Escolar Oficial"
        nodeText="SaaS Node: urby-college.aula-virtual.pro"
        periodText={`Periodo Lectivo: ${periodLabel} - ${currentYear}`}
      />

      {/* Student Profile Card */}
      <div className="bg-gray-50 border border-gray-300 p-4 rounded-lg grid grid-cols-2 gap-4 text-xs mb-6">
        <div>
          <p className="text-gray-500 uppercase font-semibold">Estudiante:</p>
          <p className="font-bold text-sm text-gray-900 mt-0.5">{student.studentName}</p>
        </div>
        <div>
          <p className="text-gray-500 uppercase font-semibold">Grado y Sección:</p>
          <p className="font-bold text-sm text-gray-900 mt-0.5">
            {selectedGradeName} • {selectedSectionName}
          </p>
        </div>
        <div>
          <p className="text-gray-500 uppercase font-semibold">Nivel Educativo:</p>
          <p className="font-bold text-gray-800 mt-0.5 uppercase">{selectedLevel}</p>
        </div>
        <div>
          <p className="text-gray-500 uppercase font-semibold">Estado de Matrícula:</p>
          <p className="font-bold text-green-700 mt-0.5">Activo / Regular</p>
        </div>
      </div>

      {/* Matrix Table */}
      {selectedPeriod !== 'Annual' ? (
        <table className="w-full text-left text-xs border border-gray-400 mb-8">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-400 font-bold uppercase text-gray-700">
              <th className="py-2 px-3 border-r border-gray-300 text-left">Asignatura</th>
              <th className="py-2 px-3 border-r border-gray-300 text-center w-16">Tarea 1</th>
              <th className="py-2 px-3 border-r border-gray-300 text-center w-16">Tarea 2</th>
              <th className="py-2 px-3 border-r border-gray-300 text-center w-16">Parcial</th>
              <th className="py-2 px-3 border-r border-gray-300 text-center w-16">{isTrimester ? 'Trimestral' : 'Bimestral'}</th>
              <th className="py-2 px-3 text-center w-20 font-bold bg-gray-50">Promedio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300">
            {coursesList.map((course) => {
              const record = getGradesForStudentCourseBimester(student.studentId, course.id, selectedPeriod);
              const average = calculateFinalAverage(record);
              return (
                <tr key={course.id}>
                  <td className="py-2.5 px-3 border-r border-gray-300 font-bold text-gray-900">{course.name}</td>
                  <td className="py-2.5 px-3 border-r border-gray-300 text-center">{record.tarea1}</td>
                  <td className="py-2.5 px-3 border-r border-gray-300 text-center">{record.tarea2}</td>
                  <td className="py-2.5 px-3 border-r border-gray-300 text-center">{record.examenParcial}</td>
                  <td className="py-2.5 px-3 border-r border-gray-300 text-center">{record.examenBimestral}</td>
                  <td className="py-2.5 px-3 text-center font-bold text-gray-950 bg-gray-50">{average.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <table className="w-full text-left text-xs border border-gray-400 mb-8">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-400 font-bold uppercase text-gray-700">
              <th className="py-2 px-3 border-r border-gray-300 text-left">Asignatura</th>
              <th className="py-2 px-3 border-r border-gray-300 text-center w-20">{isTrimester ? '1° Trimestre' : '1° Bimestre'}</th>
              <th className="py-2 px-3 border-r border-gray-300 text-center w-20">{isTrimester ? '2° Trimestre' : '2° Bimestre'}</th>
              <th className="py-2 px-3 border-r border-gray-300 text-center w-20">{isTrimester ? '3° Trimestre' : '3° Bimestre'}</th>
              {!isTrimester && <th className="py-2 px-3 border-r border-gray-300 text-center w-20">4° Bimestre</th>}
              <th className="py-2 px-3 text-center w-24 font-bold bg-gray-50">Promedio Anual</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300">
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
                <tr key={course.id}>
                  <td className="py-2.5 px-3 border-r border-gray-300 font-bold text-gray-900">{course.name}</td>
                  <td className="py-2.5 px-3 border-r border-gray-300 text-center font-medium">{a1.toFixed(1)}</td>
                  <td className="py-2.5 px-3 border-r border-gray-300 text-center font-medium">{a2.toFixed(1)}</td>
                  <td className="py-2.5 px-3 border-r border-gray-300 text-center font-medium">{a3.toFixed(1)}</td>
                  {!isTrimester && <td className="py-2.5 px-3 border-r border-gray-300 text-center font-medium">{a4.toFixed(1)}</td>}
                  <td className="py-2.5 px-3 text-center font-bold text-gray-950 bg-gray-50">{annualAvg.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      {/* Legend and signature */}
      <div className="flex justify-between items-center text-xs mt-12 pt-8 border-t border-gray-300">
        <div>
          <p className="font-bold text-gray-700 uppercase tracking-wide">Leyenda de Calificación:</p>
          <p className="text-gray-500 mt-1">Escala Vigesimal Peruana (0 a 20). Nota aprobatoria mínima: 11.</p>
        </div>
        <div className="text-center">
          <div className="w-40 border-b border-gray-400 mx-auto mb-1"></div>
          <p className="font-bold text-gray-800 uppercase tracking-wider">Dirección Académica</p>
          <p className="text-[9px] text-gray-500">Urby College - Firma Registrada</p>
        </div>
      </div>
    </div>
  );
};

export default PrintableBoleta;
