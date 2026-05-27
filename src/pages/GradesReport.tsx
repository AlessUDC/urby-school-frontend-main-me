import React, { useState, useEffect } from 'react';
import coursesData from '../data/courses.json';
import { useTenant } from '../context/TenantContext';
import academicData from '../data/academic.json';

// Shared Components
import AcademicSelector from '../components/shared/AcademicSelector';

// Specific subcomponents
import GradesTable from '../components/grades/GradesTable';
import type { GradeRecord } from '../components/grades/GradesTable';
import GradesReportModal from '../components/grades/GradesReportModal';
import PrintableBoleta from '../components/grades/PrintableBoleta';
import ConsolidatedTable from '../components/grades/ConsolidatedTable';

const GradesReport: React.FC = () => {
  const { tenantInfo } = useTenant();
  const isTrimester = tenantInfo.periodType === 'trimestre';
  // Filters
  const [selectedLevel, setSelectedLevel] = useState('secundaria');
  const [selectedGradeId, setSelectedGradeId] = useState('g5');
  const [selectedSectionId, setSelectedSectionId] = useState('s5');
  const [selectedCourseId, setSelectedCourseId] = useState('1'); // Mathematics default
  const [activeReportTab, setActiveReportTab] = useState<'course' | 'consolidated' | 'student'>('course');
  const [selectedStudentId, setSelectedStudentId] = useState('1');

  // Mock grade database in-memory
  const [gradesDb, setGradesDb] = useState<Record<string, GradeRecord[]>>({
    's5_1': [
      { studentId: '1', studentName: 'Lucía Mendoza', tarea1: 18, tarea2: 19, examenParcial: 17, examenBimestral: 18 },
      { studentId: '5', studentName: 'Elena Silva', tarea1: 15, tarea2: 14, examenParcial: 16, examenBimestral: 15 },
      { studentId: '2', studentName: 'Carlos Ruiz', tarea1: 12, tarea2: 13, examenParcial: 11, examenBimestral: 14 }
    ],
    's5_2': [
      { studentId: '1', studentName: 'Lucía Mendoza', tarea1: 17, tarea2: 18, examenParcial: 19, examenBimestral: 20 },
      { studentId: '5', studentName: 'Elena Silva', tarea1: 14, tarea2: 15, examenParcial: 15, examenBimestral: 16 },
      { studentId: '2', studentName: 'Carlos Ruiz', tarea1: 13, tarea2: 12, examenParcial: 14, examenBimestral: 11 }
    ]
  });

  // Modal Report Card State
  const [reportCardStudent, setReportCardStudent] = useState<GradeRecord | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<'B1' | 'B2' | 'B3' | 'B4' | 'Annual'>('B1');

  useEffect(() => {
    if (tenantInfo.periodType === 'trimestre' && selectedPeriod === 'B4') {
      setSelectedPeriod('B1');
    }
  }, [tenantInfo.periodType, selectedPeriod]);

  const coursesList = [
    { id: '1', name: 'Matemática' },
    { id: '2', name: 'Comunicación (Lenguaje)' },
    { id: '3', name: 'Ciencia y Tecnología' },
    { id: '4', name: 'Inglés Técnico' },
    { id: '5', name: 'Historia, Geografía y Economía' },
    { id: '6', name: 'Formación Ciudadana y Cívica' },
    { id: '7', name: 'Persona, Familia y Relaciones Humanas' },
    { id: '8', name: 'Educación Física' },
    { id: '9', name: 'Arte y Cultura' },
    { id: '10', name: 'Educación para el Trabajo' },
    { id: '11', name: 'Educación Religiosa' },
    { id: '12', name: 'Física Elemental' },
    { id: '13', name: 'Química Orgánica' },
    { id: '14', name: 'Álgebra y Geometría' },
    { id: '15', name: 'Literatura Universal' },
    { id: '16', name: 'Tutoría y Orientación' }
  ];

  const getGradesForStudentCourseBimester = (
    studentId: string,
    courseId: string,
    bimester: 'B1' | 'B2' | 'B3' | 'B4' | 'Annual'
  ): GradeRecord => {
    const targetBim = bimester === 'Annual' ? 'B1' : bimester;
    
    if (targetBim === 'B1') {
      const dbKey = `s5_${courseId}`;
      const found = gradesDb[dbKey]?.find(s => s.studentId === studentId);
      if (found) return found;
    }

    const seed = studentId.charCodeAt(0) + courseId.charCodeAt(0) + targetBim.charCodeAt(1);
    const t1 = 12 + (seed % 9);
    const t2 = 11 + ((seed + 3) % 9);
    const ep = 10 + ((seed + 7) % 11);
    const eb = 11 + ((seed + 11) % 10);

    return {
      studentId,
      studentName: '',
      tarea1: t1,
      tarea2: t2,
      examenParcial: ep,
      examenBimestral: eb
    };
  };

  // Dropdown helper functions
  const grades = (academicData as any)[selectedLevel] || [];
  const activeGrade = grades.find((g: any) => g.id === selectedGradeId);
  const sections = activeGrade?.sections || [];
  const activeSection = sections.find((s: any) => s.id === selectedSectionId);

  // Active key for grades database mapping
  const activeDbKey = `${selectedSectionId}_${selectedCourseId}`;
  
  // Current grades listed on screen
  const currentGrades = gradesDb[activeDbKey] || [
    { studentId: '1', studentName: 'Lucía Mendoza', tarea1: 0, tarea2: 0, examenParcial: 0, examenBimestral: 0 },
    { studentId: '5', studentName: 'Elena Silva', tarea1: 0, tarea2: 0, examenParcial: 0, examenBimestral: 0 },
    { studentId: '2', studentName: 'Carlos Ruiz', tarea1: 0, tarea2: 0, examenParcial: 0, examenBimestral: 0 }
  ];

  // Helper to calculate student averages using dynamic tenant criteria weights
  const calculateFinalAverage = (record: GradeRecord) => {
    const weights = tenantInfo.gradeWeights || { tareas: 20, practicas: 20, examenMensual: 30, examenBimestral: 30 };
    const finalScore = 
      (record.tarea1 * (weights.tareas / 100)) +
      (record.tarea2 * (weights.practicas / 100)) +
      (record.examenParcial * (weights.examenMensual / 100)) +
      (record.examenBimestral * (weights.examenBimestral / 100));
    return Math.round(finalScore * 10) / 10;
  };

  // Change individual grades in the spreadsheet
  const handleGradeChange = (studentId: string, field: keyof Omit<GradeRecord, 'studentId' | 'studentName'>, val: string) => {
    const parsedVal = parseFloat(val);
    const checkedVal = isNaN(parsedVal) ? 0 : Math.max(0, Math.min(20, parsedVal));

    const updatedRecords = currentGrades.map(rec => {
      if (rec.studentId !== studentId) return rec;
      return {
        ...rec,
        [field]: checkedVal
      };
    });

    setGradesDb({
      ...gradesDb,
      [activeDbKey]: updatedRecords
    });
  };

  const currentYear = new Date().getFullYear();

  const handlePrintBoleta = () => {
    window.print();
  };

  const handleSelectorChange = (updates: {
    level: string;
    gradeId: string;
    sectionId: string;
    courseId?: string;
  }) => {
    setSelectedLevel(updates.level);
    setSelectedGradeId(updates.gradeId);
    setSelectedSectionId(updates.sectionId);
    if (updates.courseId) {
      setSelectedCourseId(updates.courseId);
    }
  };

  const selectedCourseName = coursesData.find(c => c.id === selectedCourseId)?.name || 'Curso';

  return (
    <>
      {/* SCREEN INTERFACE (Hidden on Print) */}
      <div className="space-y-6 animate-in fade-in duration-300 print:hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-brand-gray-border pb-5">
          <div>
            <h2 className="text-2xl font-bold text-brand-gray-dark flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7 mr-2 text-module-alumnos">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.375M9 18h3.375m1.5-13.5h3.375a2.625 2.625 0 012.625 2.625v12.75a2.625 2.625 0 01-2.625 2.625H9.75a2.625 2.625 0 01-2.625-2.625V7.125A2.625 2.625 0 019.75 4.5h3.375z" />
              </svg>
              Registro de Calificaciones (Actas de Notas)
            </h2>
            <p className="text-brand-gray-light text-sm mt-1">Ingresa notas en tiempo real a la matriz académica y emite boletas del estudiante.</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-brand-gray-border gap-6">
          <button
            type="button"
            onClick={() => setActiveReportTab('course')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeReportTab === 'course'
                ? 'border-brand-blue text-brand-blue'
                : 'border-transparent text-brand-gray-light hover:text-brand-gray-dark'
            }`}
          >
            Registro por Curso
          </button>
          <button
            type="button"
            onClick={() => setActiveReportTab('consolidated')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeReportTab === 'consolidated'
                ? 'border-brand-blue text-brand-blue'
                : 'border-transparent text-brand-gray-light hover:text-brand-gray-dark'
            }`}
          >
            Consolidado General
          </button>
          <button
            type="button"
            onClick={() => setActiveReportTab('student')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeReportTab === 'student'
                ? 'border-brand-blue text-brand-blue'
                : 'border-transparent text-brand-gray-light hover:text-brand-gray-dark'
            }`}
          >
            Reporte por Alumno
          </button>
        </div>

        {/* Reusable Filters Panel */}
        {activeReportTab === 'course' ? (
          <AcademicSelector
            selectedLevel={selectedLevel}
            selectedGradeId={selectedGradeId}
            selectedSectionId={selectedSectionId}
            selectedCourseId={selectedCourseId}
            onChange={handleSelectorChange}
            coursesList={coursesData}
            containerClassName="bg-surface border border-brand-gray-border p-4 rounded-lg shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-4"
          />
        ) : (
          <AcademicSelector
            selectedLevel={selectedLevel}
            selectedGradeId={selectedGradeId}
            selectedSectionId={selectedSectionId}
            onChange={handleSelectorChange}
            containerClassName="bg-surface border border-brand-gray-border p-4 rounded-lg shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4"
          />
        )}

        {/* Matrix SpreadSheet Component */}
        {activeReportTab === 'course' ? (
          <GradesTable
            courseName={selectedCourseName}
            currentGrades={currentGrades}
            calculateFinalAverage={calculateFinalAverage}
            onOpenReportCard={(student) => {
              setReportCardStudent(student);
              setIsReportModalOpen(true);
            }}
          />
        ) : activeReportTab === 'consolidated' ? (
          <ConsolidatedTable
            coursesList={coursesList}
            students={currentGrades}
            getGradesForStudentCourseBimester={getGradesForStudentCourseBimester}
            calculateFinalAverage={calculateFinalAverage}
            onOpenReportCard={(student) => {
              setReportCardStudent(student);
              setIsReportModalOpen(true);
            }}
          />
        ) : (
          <div className="space-y-4">
            {/* Student selector bar */}
            <div className="bg-surface border border-brand-gray-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center gap-4 justify-between">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <label htmlFor="student-select" className="text-sm font-bold text-brand-gray-dark whitespace-nowrap">Estudiante:</label>
                <select
                  id="student-select"
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full sm:w-64 text-sm bg-surface border border-brand-gray-border rounded px-3 py-2 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none font-medium"
                >
                  {currentGrades.map((s) => (
                    <option key={s.studentId} value={s.studentId}>{s.studentName}</option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  const found = currentGrades.find(s => s.studentId === selectedStudentId);
                  if (found) {
                    setReportCardStudent(found);
                    setIsReportModalOpen(true);
                  }
                }}
                className="bg-brand-gray-dark hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.82l-.24.24c-1.31 1.31-3.44 1.31-4.75 0L1.5 13.82M6.72 13.82L15 5.54a2.24 2.24 0 113.16 3.16L9.88 17M6.72 13.82L9.88 17m0 0l.24-.24c1.31-1.31 1.31-3.44 0-4.75L6.72 13.82zm3.16 3.18L17 8.66m-1.5 11.25H21M17 19.91l.24-.24c.73-.73.73-1.92 0-2.65L15 15" />
                </svg>
                Imprimir Boleta Oficial
              </button>
            </div>

            {/* Student academic report card matrix */}
            <div className="bg-surface border border-brand-gray-border rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 bg-brand-gray-bg/30 border-b border-brand-gray-border">
                <h3 className="font-bold text-brand-gray-dark text-sm">
                  Reporte Académico Anual - {currentGrades.find(s => s.studentId === selectedStudentId)?.studentName}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap border-separate border-spacing-0">
                  <thead className="bg-[#f9fafb] text-[11px] font-bold text-brand-gray-light uppercase tracking-wider">
                    <tr>
                      <th className="py-4 px-6 border-b border-brand-gray-border">Curso / Materia</th>
                      <th className="py-4 px-4 text-center border-b border-brand-gray-border">{isTrimester ? '1° Trimestre' : '1° Bimestre'}</th>
                      <th className="py-4 px-4 text-center border-b border-brand-gray-border">{isTrimester ? '2° Trimestre' : '2° Bimestre'}</th>
                      <th className="py-4 px-4 text-center border-b border-brand-gray-border">{isTrimester ? '3° Trimestre' : '3° Bimestre'}</th>
                      {!isTrimester && <th className="py-4 px-4 text-center border-b border-brand-gray-border">4° Bimestre</th>}
                      <th className="py-4 px-6 text-center font-bold border-b border-brand-gray-border bg-brand-gray-bg/10 w-36">Promedio Anual</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-gray-border/60">
                    {coursesList.map((course) => {
                      const r1 = getGradesForStudentCourseBimester(selectedStudentId, course.id, 'B1');
                      const r2 = getGradesForStudentCourseBimester(selectedStudentId, course.id, 'B2');
                      const r3 = getGradesForStudentCourseBimester(selectedStudentId, course.id, 'B3');
                      const r4 = !isTrimester ? getGradesForStudentCourseBimester(selectedStudentId, course.id, 'B4') : null;

                      const a1 = calculateFinalAverage(r1);
                      const a2 = calculateFinalAverage(r2);
                      const a3 = calculateFinalAverage(r3);
                      const a4 = r4 ? calculateFinalAverage(r4) : 0;

                      const annualAvg = isTrimester ? (a1 + a2 + a3) / 3 : (a1 + a2 + a3 + a4) / 4;

                      return (
                        <tr key={course.id} className="hover:bg-brand-gray-bg/10 transition-colors">
                          <td className="py-3.5 px-6 font-bold text-brand-gray-dark border-b border-brand-gray-border">{course.name}</td>
                          <td className="py-3.5 px-4 text-center border-b border-brand-gray-border font-medium text-brand-gray-dark">{a1.toFixed(1)}</td>
                          <td className="py-3.5 px-4 text-center border-b border-brand-gray-border font-medium text-brand-gray-dark">{a2.toFixed(1)}</td>
                          <td className="py-3.5 px-4 text-center border-b border-brand-gray-border font-medium text-brand-gray-dark">{a3.toFixed(1)}</td>
                          {!isTrimester && <td className="py-3.5 px-4 text-center border-b border-brand-gray-border font-medium text-brand-gray-dark">{a4.toFixed(1)}</td>}
                          <td className="py-3.5 px-6 text-center font-bold border-b border-brand-gray-border text-emerald-600 bg-emerald-500/5">
                            {annualAvg.toFixed(1)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL: SHOW STUDENT REPORT CARD (BOLETA DE NOTAS) */}
      {isReportModalOpen && reportCardStudent && (
        <GradesReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          student={reportCardStudent}
          selectedGradeName={activeGrade?.name || 'Grado'}
          selectedSectionName={activeSection?.name || 'Sección'}
          selectedPeriod={selectedPeriod}
          setSelectedPeriod={setSelectedPeriod}
          coursesList={coursesList}
          getGradesForStudentCourseBimester={getGradesForStudentCourseBimester}
          calculateFinalAverage={calculateFinalAverage}
          handlePrintBoleta={handlePrintBoleta}
          currentYear={currentYear}
        />
      )}

      {/* PRINT CONTAINER (Visible ONLY when printing boleta) */}
      {reportCardStudent && (
        <PrintableBoleta
          student={reportCardStudent}
          selectedGradeName={activeGrade?.name || 'Grado'}
          selectedSectionName={activeSection?.name || 'Sección'}
          selectedLevel={selectedLevel}
          selectedPeriod={selectedPeriod}
          coursesList={coursesList}
          getGradesForStudentCourseBimester={getGradesForStudentCourseBimester}
          calculateFinalAverage={calculateFinalAverage}
          currentYear={currentYear}
        />
      )}
    </>
  );
};

export default GradesReport;
