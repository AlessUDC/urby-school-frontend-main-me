import React from 'react';
import academicData from '../../data/academic.json';

interface AcademicSelectorProps {
  selectedLevel: string;
  selectedGradeId: string;
  selectedSectionId: string;
  selectedCourseId?: string;
  onChange: (updates: {
    level: string;
    gradeId: string;
    sectionId: string;
    courseId?: string;
  }) => void;
  coursesList?: { id: string; name: string }[];
  containerClassName?: string;
}

const AcademicSelector: React.FC<AcademicSelectorProps> = ({
  selectedLevel,
  selectedGradeId,
  selectedSectionId,
  selectedCourseId,
  onChange,
  coursesList,
  containerClassName = "grid grid-cols-1 sm:grid-cols-4 gap-4",
}) => {
  const grades = (academicData as any)[selectedLevel] || [];
  const activeGrade = grades.find((g: any) => g.id === selectedGradeId);
  const sections = activeGrade?.sections || [];

  const handleLevelChange = (level: string) => {
    const defaultGrades = (academicData as any)[level] || [];
    const firstGrade = defaultGrades[0];
    const firstSection = firstGrade?.sections?.[0];
    onChange({
      level,
      gradeId: firstGrade ? firstGrade.id : '',
      sectionId: firstSection ? firstSection.id : '',
      courseId: selectedCourseId,
    });
  };

  const handleGradeChange = (gradeId: string) => {
    const foundGrade = grades.find((g: any) => g.id === gradeId);
    const firstSection = foundGrade?.sections?.[0];
    onChange({
      level: selectedLevel,
      gradeId,
      sectionId: firstSection ? firstSection.id : '',
      courseId: selectedCourseId,
    });
  };

  const handleSectionChange = (sectionId: string) => {
    onChange({
      level: selectedLevel,
      gradeId: selectedGradeId,
      sectionId,
      courseId: selectedCourseId,
    });
  };

  const handleCourseChange = (courseId: string) => {
    onChange({
      level: selectedLevel,
      gradeId: selectedGradeId,
      sectionId: selectedSectionId,
      courseId,
    });
  };

  const hasCourse = selectedCourseId !== undefined && coursesList !== undefined;

  return (
    <div className={containerClassName}>
      <div>
        <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Nivel</label>
        <select
          value={selectedLevel}
          onChange={(e) => handleLevelChange(e.target.value)}
          className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none"
        >
          <option value="inicial">Inicial</option>
          <option value="primaria">Primaria</option>
          <option value="secundaria">Secundaria</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Grado</label>
        <select
          value={selectedGradeId}
          onChange={(e) => handleGradeChange(e.target.value)}
          className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none"
        >
          <option value="" disabled>Seleccionar Grado</option>
          {grades.map((g: any) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Sección</label>
        <select
          value={selectedSectionId}
          onChange={(e) => handleSectionChange(e.target.value)}
          className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none"
          disabled={!selectedGradeId}
        >
          <option value="" disabled>Seleccionar Sección</option>
          {sections.map((s: any) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      {hasCourse && (
        <div>
          <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Curso / Materia</label>
          <select
            value={selectedCourseId}
            onChange={(e) => handleCourseChange(e.target.value)}
            className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none"
          >
            {coursesList.map((course) => (
              <option key={course.id} value={course.id}>{course.name}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

export default AcademicSelector;
