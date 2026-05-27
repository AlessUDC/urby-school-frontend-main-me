import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePagination } from '../hooks/usePagination';
import academicData from '../data/academic.json';
import allCourses from '../data/courses.json';
import { Table, Thead, Tbody, Tr, Th, Td } from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import Pagination from '../components/ui/Pagination';

const SectionCourses = () => {
  const { level, gradeId, sectionId } = useParams();
  const navigate = useNavigate();

  // Find section info
  const grade = (academicData as any)[level || '']?.find((g: any) => g.id === gradeId);
  const section = grade?.sections?.find((s: any) => s.id === sectionId);

  // States
  const [assignedCourses, setAssignedCourses] = useState<any[]>(allCourses.slice(0, 4)); // Dummy initial assigned
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Available courses
  const assignedIds = assignedCourses.map(c => c.id);
  const availableCourses = allCourses.filter(c => !assignedIds.includes(c.id) && 
    (c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     c.specialty.toLowerCase().includes(searchTerm.toLowerCase())));

  const handleAssign = (course: any) => {
    setAssignedCourses([...assignedCourses, course]);
  };

  const handleRemove = (courseId: string) => {
    if(window.confirm('¿Desea remover este curso de la sección?')) {
      setAssignedCourses(assignedCourses.filter(c => c.id !== courseId));
    }
  };

  const {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    paginatedData,
  } = usePagination(assignedCourses, 5);

  if (!section) return <div className="p-8 text-center text-state-danger">Sección no encontrada.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header with Back Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <button 
            onClick={() => navigate(`/academico/${level}`)}
            className="flex items-center text-sm font-medium text-module-cursos hover:text-emerald-700 mb-2 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Volver a {level}
          </button>
          <h2 className="text-2xl font-bold text-brand-gray-dark">
            Cursos Asignados - {section.name}
          </h2>
          <p className="text-brand-gray-light text-sm mt-1">{grade?.name} • Nivel {level}</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-module-cursos hover:bg-emerald-600 text-white px-5 py-2 rounded shadow-sm transition-colors font-medium flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Asignar Curso
        </button>
      </div>

      {/* Assigned Courses Table */}
      <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border overflow-hidden">
        {assignedCourses.length === 0 ? (
          <p className="text-brand-gray-light text-center py-8 p-6">No hay cursos asignados a esta sección.</p>
        ) : (
          <>
            <Table>
              <Thead>
                <Th>Nombre del Curso</Th>
                <Th>Código</Th>
                <Th>Especialidad</Th>
                <Th className="text-right">Acciones</Th>
              </Thead>
              <Tbody>
                {paginatedData.map((course) => (
                  <Tr key={course.id}>
                    <Td>
                      <span className="font-medium text-brand-gray-dark">{course.name}</span>
                    </Td>
                    <Td>{course.courseCode}</Td>
                    <Td>
                      <span className="bg-brand-gray-bg text-brand-gray-dark text-xs font-medium px-2.5 py-0.5 rounded-full border border-brand-gray-border">
                        {course.specialty}
                      </span>
                    </Td>
                    <Td className="text-right">
                      <button 
                        onClick={() => handleRemove(course.id)}
                        className="text-state-danger hover:text-red-700 font-medium text-sm transition-colors"
                      >
                        Remover
                      </button>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
            <Pagination
              totalItems={assignedCourses.length}
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onLimitChange={setItemsPerPage}
              colorClass="bg-module-cursos border-module-cursos"
            />
          </>
        )}
      </div>

      {/* Add Course Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Asignar Nuevo Curso"
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          <div className="relative">
            <input
              type="text"
              id="search_course"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-brand-gray-dark bg-transparent rounded-lg border-2 border-brand-gray-border appearance-none focus:outline-none focus:ring-0 focus:border-module-cursos peer transition-colors"
              placeholder=" "
            />
            <label
              htmlFor="search_course"
              className="absolute text-sm text-brand-gray-light duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-surface px-2 peer-focus:px-2 peer-focus:text-module-cursos peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1 font-medium"
            >
              Buscar por nombre o especialidad...
            </label>
          </div>
          
          <div className="max-h-60 overflow-y-auto border border-brand-gray-border rounded mt-2">
            <ul className="divide-y divide-brand-gray-border">
              {availableCourses.length === 0 ? (
                <li className="px-4 py-6 text-center text-brand-gray-light text-sm">No se encontraron cursos disponibles.</li>
              ) : (
                availableCourses.map(course => (
                  <li key={course.id} className="px-4 py-3 flex justify-between items-center hover:bg-brand-gray-bg transition-colors">
                    <div>
                      <p className="font-medium text-brand-gray-dark text-sm">{course.name}</p>
                      <p className="text-xs text-brand-gray-light">Esp: {course.specialty}</p>
                    </div>
                    <button 
                      onClick={() => handleAssign(course)}
                      className="px-3 py-1 bg-brand-gray-bg hover:bg-module-cursos hover:text-white text-module-cursos border border-module-cursos/30 rounded text-sm font-medium transition-colors"
                    >
                      Asignar
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div className="pt-4 border-t border-brand-gray-border flex justify-end">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium"
            >
              Cerrar
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default SectionCourses;
