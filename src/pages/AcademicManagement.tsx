import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import InputFloating from '../components/ui/InputFloating';
import Modal from '../components/ui/Modal';
import academicData from '../data/academic.json';
import { useTheme } from '../context/ThemeContext';

// Types
interface Section {
  id: string;
  name: string;
  studentCount: number;
  courseCount: number;
}

interface Grade {
  id: string;
  name: string;
  sections: Section[];
}

const AcademicManagement = () => {
  const { level } = useParams<{ level: string }>();
  const navigate = useNavigate();
  const activeLevel = level || 'primaria';
  const { theme } = useTheme();
  // States
  const [grades, setGrades] = useState<Grade[]>((academicData as Record<string, Grade[]>)[activeLevel] || []);
  const [expandedGrades, setExpandedGrades] = useState<string[]>(grades.map(g => g.id));

  // Sync state when route changes
  useEffect(() => {
    const newData = (academicData as Record<string, Grade[]>)[activeLevel] || [];
    setGrades(newData);
    setExpandedGrades(newData.map(g => g.id));
  }, [activeLevel]);

  // Modals
  const [isNewGradeModalOpen, setIsNewGradeModalOpen] = useState(false);
  const [isNewSectionModalOpen, setIsNewSectionModalOpen] = useState(false);
  const [, setSelectedGradeId] = useState<string | null>(null);
  const [editingSection, setEditingSection] = useState<{gradeId: string, section: Section} | null>(null);
  const [deletingSection, setDeletingSection] = useState<{gradeId: string, section: Section} | null>(null);

  const confirmDeleteSection = () => {
    if (deletingSection) {
      setGrades(grades.map(g => g.id === deletingSection.gradeId ? { ...g, sections: g.sections.filter(s => s.id !== deletingSection.section.id) } : g));
      setDeletingSection(null);
    }
  };

  const toggleGrade = (gradeId: string) => {
    setExpandedGrades(prev =>
      prev.includes(gradeId) ? prev.filter(id => id !== gradeId) : [...prev, gradeId]
    );
  };

  const getLevelTitle = () => {
    switch (activeLevel) {
      case 'inicial': return 'Inicial';
      case 'primaria': return 'Primaria';
      case 'secundaria': return 'Secundaria';
      default: return 'Gestión de Grados';
    }
  };

  const openNewSectionModal = (gradeId: string) => {
    setSelectedGradeId(gradeId);
    setIsNewSectionModalOpen(true);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-gray-dark capitalize">{getLevelTitle()}</h2>
          <p className="text-brand-gray-light text-sm mt-1">Administra los grados, secciones, alumnos y cursos de este nivel.</p>
        </div>
        <button
          onClick={() => setIsNewGradeModalOpen(true)}
          className="bg-module-matricula hover:bg-emerald-600 text-white px-5 py-2 rounded shadow-sm transition-colors font-medium flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nuevo Grado
        </button>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {grades.length === 0 ? (
          <div className="bg-surface border border-brand-gray-border border-dashed rounded-lg p-12 text-center">
            <p className="text-brand-gray-light mb-4">No hay grados creados en este nivel.</p>
            <button
              onClick={() => setIsNewGradeModalOpen(true)}
              className="text-module-matricula font-bold hover:underline"
            >
              Crea tu primer grado aquí
            </button>
          </div>
        ) : (
          grades.map((grade) => {
            const isExpanded = expandedGrades.includes(grade.id);
            return (
              <div key={grade.id} className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border overflow-hidden transition-all">
                {/* Accordion Header */}
                <div
                  className="px-6 py-4 flex items-center justify-between cursor-pointer bg-brand-gray-bg/30 hover:bg-brand-gray-bg transition-colors"
                  onClick={() => toggleGrade(grade.id)}
                >
                  <div className="flex items-center space-x-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 text-brand-gray-dark transition-transform ${isExpanded ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <h3 className="text-lg font-bold text-brand-gray-dark">{grade.name}</h3>
                    <span className="bg-white border border-brand-gray-border text-brand-gray-light text-xs px-2 py-0.5 rounded-full font-medium shadow-sm">
                      {grade.sections.length} secciones
                    </span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={(e) => { e.stopPropagation(); openNewSectionModal(grade.id); }}
                      className={`text-sm font-medium  hover:text-emerald-700   bg-emerald-50 ${theme === 'dark' && 'dark:bg-gray-600 text-module-matricula'} px-3 py-1 rounded transition-colors`}
                    >
                      + Agregar Sección
                    </button>
                  </div>
                </div>

                {/* Accordion Content (Sections) */}
                {isExpanded && (
                  <div className={`border-t border-brand-gray-border bg-white ${theme === 'dark' && 'dark:bg-gray-800'} p-6`}>
                    {grade.sections.length === 0 ? (
                      <p className="text-sm text-brand-gray-light text-center py-4">No hay secciones registradas en {grade.name}.</p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {grade.sections.map(section => (
                          <div key={section.id} className="border border-brand-gray-border rounded p-4 hover:shadow-md transition-shadow group relative">
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-bold text-brand-gray-dark">{section.name}</h4>
                              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                  onClick={(e) => { e.stopPropagation(); setEditingSection({ gradeId: grade.id, section }); }}
                                  className="text-brand-gray-light hover:text-brand-blue p-1.5 rounded transition-colors" 
                                  title="Editar Sección"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                                  </svg>
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); setDeletingSection({ gradeId: grade.id, section }); }}
                                  className="text-brand-gray-light hover:text-state-danger p-1.5 rounded transition-colors" 
                                  title="Eliminar Sección"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                  </svg>
                                </button>
                              </div>
                            </div>

                            <div className="space-y-2 mb-4">
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-brand-gray-light">Alumnos matriculados:</span>
                                <span className="font-bold text-brand-gray-dark">{section.studentCount}</span>
                              </div>
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-brand-gray-light">Cursos asignados:</span>
                                <span className="font-bold text-brand-gray-dark">{section.courseCount}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-brand-gray-border">
                              <button 
                                onClick={() => navigate(`/academico/${activeLevel}/${grade.id}/${section.id}/alumnos`)}
                                className="flex justify-center items-center py-1.5 text-sm font-medium text-brand-blue hover:bg-brand-blue/10 rounded transition-colors"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                </svg>
                                Alumnos
                              </button>
                              <button 
                                onClick={() => navigate(`/academico/${activeLevel}/${grade.id}/${section.id}/cursos`)}
                                className="flex justify-center items-center py-1.5 text-sm font-medium text-module-cursos hover:bg-module-cursos/10 rounded transition-colors"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                                </svg>
                                Cursos
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Nuevo Grado */}
      <Modal
        isOpen={isNewGradeModalOpen}
        onClose={() => setIsNewGradeModalOpen(false)}
        title={`Crear Nuevo Grado - ${getLevelTitle()}`}
        maxWidth="max-w-md"
      >
        <form onSubmit={(e) => { e.preventDefault(); setIsNewGradeModalOpen(false); }} className="space-y-4">
          <InputFloating
            id="grade_name"
            label="Nombre del Grado (ej. 3er Grado)"
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={() => setIsNewGradeModalOpen(false)} className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-module-matricula hover:bg-emerald-600 text-white rounded transition-colors text-sm font-medium">Crear Grado</button>
          </div>
        </form>
      </Modal>

      {/* Modal: Nueva Sección */}
      <Modal
        isOpen={isNewSectionModalOpen}
        onClose={() => setIsNewSectionModalOpen(false)}
        title="Agregar Nueva Sección"
        maxWidth="max-w-md"
      >
        <form onSubmit={(e) => { e.preventDefault(); setIsNewSectionModalOpen(false); }} className="space-y-4">
          <InputFloating
            id="section_name"
            label="Nombre de la Sección (ej. Sección A, Única)"
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={() => setIsNewSectionModalOpen(false)} className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-module-matricula hover:bg-emerald-600 text-white rounded transition-colors text-sm font-medium">Guardar Sección</button>
          </div>
        </form>
      </Modal>

      {/* Modal: Editar Sección */}
      <Modal
        isOpen={!!editingSection}
        onClose={() => setEditingSection(null)}
        title="Editar Sección"
        maxWidth="max-w-md"
      >
        <form onSubmit={(e) => { e.preventDefault(); setEditingSection(null); }} className="space-y-4">
          <InputFloating
            id="edit_section_name"
            label="Nombre de la Sección"
            defaultValue={editingSection?.section.name}
            required
          />
          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={() => setEditingSection(null)} className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-module-matricula hover:bg-emerald-600 text-white rounded transition-colors text-sm font-medium">Actualizar Sección</button>
          </div>
        </form>
      </Modal>

      {/* Modal: Confirmar Eliminación */}
      <Modal
        isOpen={!!deletingSection}
        onClose={() => setDeletingSection(null)}
        title="Eliminar Sección"
        maxWidth="max-w-sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-brand-gray-light">
            ¿Está seguro que desea eliminar la <strong>{deletingSection?.section.name}</strong>? Esta acción no se puede deshacer.
          </p>
          <div className="flex justify-end space-x-3 pt-4">
            <button 
              type="button" 
              onClick={() => setDeletingSection(null)} 
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium"
            >
              Cancelar
            </button>
            <button 
              type="button" 
              onClick={confirmDeleteSection} 
              className="px-4 py-2 bg-state-danger hover:bg-red-700 text-white rounded transition-colors text-sm font-medium shadow-sm"
            >
              Sí, Eliminar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AcademicManagement;
