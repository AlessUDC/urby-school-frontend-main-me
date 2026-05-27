import AcademicSelector from '../shared/AcademicSelector';
import { useTenant } from '../../context/TenantContext';

interface StepAcademicProps {
  academicForm: {
    level: string;
    gradeId: string;
    sectionId: string;
  };
  setAcademicForm: React.Dispatch<React.SetStateAction<{
    level: string;
    gradeId: string;
    sectionId: string;
  }>>;
  academicData: any;
}

const StepAcademic: React.FC<StepAcademicProps> = ({
  academicForm,
  setAcademicForm,
  academicData,
}) => {
  const { tenantInfo } = useTenant();
  const grades = (academicData as any)[academicForm.level] || [];
  const selectedGrade = grades.find((g: any) => g.id === academicForm.gradeId);
  const sections = selectedGrade?.sections || [];
  const selectedSection = sections.find((s: any) => s.id === academicForm.sectionId);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-brand-gray-dark mb-1">Paso 2: Asignación Académica</h3>
        <p className="text-sm text-brand-gray-light">Establece el nivel escolar, grado y la sección correspondiente a este ciclo.</p>
      </div>

      <AcademicSelector
        selectedLevel={academicForm.level}
        selectedGradeId={academicForm.gradeId}
        selectedSectionId={academicForm.sectionId}
        onChange={(updates) => setAcademicForm({
          level: updates.level,
          gradeId: updates.gradeId,
          sectionId: updates.sectionId,
        })}
        containerClassName="grid grid-cols-1 sm:grid-cols-3 gap-4"
      />

      {selectedSection && (
        <div className="mt-6 border border-brand-gray-border rounded-xl bg-surface p-5 shadow-sm animate-in fade-in slide-in-from-top duration-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-brand-gray-border">
            
            {/* Left: Occupancy */}
            <div className="flex items-center space-x-4 pb-4 sm:pb-0">
              <div className="w-10 h-10 rounded-full bg-module-alumnos/10 text-module-alumnos flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0 1 10.089 21c-2.243 0-4.32-.647-6.08-1.774M3.58 12.33c-.096-.327-.145-.671-.145-1.03C3.58 7.747 7.747 3.58 12.33 3.58c1.353 0 2.625.32 3.759.888m-12.5 7.862C3.18 12.75 3 13.34 3 14c0 2.508 1.897 4.57 4.38 4.887m1.22-9.217c-.503-.91-.788-1.957-.788-3.07v-.003c0-.663.097-1.302.279-1.905m12.44 9.217c.502-.91.788-1.957.788-3.07v-.003c0-.663-.097-1.302-.279-1.905m0 0a8.967 8.967 0 0 1-1.782-4.78m-10.38 4.78a8.967 8.967 0 0 0 1.782-4.78m0 0a8.967 8.967 0 0 1 1.782 4.78m-1.782-4.78v-.003c0-.663.097-1.302.279-1.905M12 3a9 9 0 0 0-9 9m18 0a9 9 0 0 0-9-9" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-[10px] text-brand-gray-light uppercase font-bold tracking-wider">Aforo de Sección</span>
                <span className="text-sm font-bold text-brand-gray-dark mt-0.5 block">{selectedSection.studentCount} / 30 Alumnos</span>
                <div className="w-full bg-brand-gray-bg h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      selectedSection.studentCount >= 28
                        ? 'bg-state-danger'
                        : selectedSection.studentCount >= 22
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${(selectedSection.studentCount / 30) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Right: Courses */}
            <div className="flex items-center space-x-4 pt-4 sm:pt-0 sm:pl-6">
              <div className="w-10 h-10 rounded-full bg-module-cursos/10 text-module-cursos flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-[10px] text-brand-gray-light uppercase font-bold tracking-wider">Plan de Estudios</span>
                <span className="text-sm font-bold text-brand-gray-dark mt-0.5 block">{selectedSection.courseCount} Cursos Asignados</span>
                <span className="text-[10px] text-brand-gray-light font-medium block mt-1">
                  {tenantInfo.periodType === 'trimestre' ? 'Trimestres I, II y III' : 'Bimestres I, II, III y IV'}
                </span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default StepAcademic;
