import React from 'react';

interface FilteringToolbarProps {
  selectedLevel: string;
  setSelectedLevel: (level: string) => void;
  selectedGradeId: string;
  setSelectedGradeId: (gradeId: string) => void;
  selectedSectionId: string;
  setSelectedSectionId: (sectionId: string) => void;
  grades: { id: string; name: string; sections: any[] }[];
  sections: { id: string; name: string }[];
  academicData: any;
}

const FilteringToolbar: React.FC<FilteringToolbarProps> = ({
  selectedLevel,
  setSelectedLevel,
  selectedGradeId,
  setSelectedGradeId,
  selectedSectionId,
  setSelectedSectionId,
  grades,
  sections,
  academicData,
}) => {
  return (
    <div className="bg-surface border border-brand-gray-border p-4 rounded-lg shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div>
        <label className="block text-xs font-bold text-brand-gray-light uppercase tracking-wider mb-2">Nivel</label>
        <select
          value={selectedLevel}
          onChange={(e) => {
            setSelectedLevel(e.target.value);
            const firstGrade = (academicData as any)[e.target.value]?.[0];
            setSelectedGradeId(firstGrade ? firstGrade.id : '');
            setSelectedSectionId(firstGrade?.sections?.[0]?.id || '');
          }}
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
          onChange={(e) => {
            setSelectedGradeId(e.target.value);
            const foundGrade = grades.find((g: any) => g.id === e.target.value);
            setSelectedSectionId(foundGrade?.sections?.[0]?.id || '');
          }}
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
          onChange={(e) => setSelectedSectionId(e.target.value)}
          className="w-full text-sm bg-surface border border-brand-gray-border rounded px-3 py-2 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue focus:border-brand-blue outline-none"
          disabled={!selectedGradeId}
        >
          <option value="" disabled>Seleccionar Sección</option>
          {sections.map((s: any) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilteringToolbar;
