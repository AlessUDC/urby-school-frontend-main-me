import React, { useState } from 'react';
import { usePagination } from '../hooks/usePagination';
import coursesData from '../data/courses.json';
import AvatarInitials from '../components/ui/AvatarInitials';
import Modal from '../components/ui/Modal';
import InputFloating from '../components/ui/InputFloating';
import SelectFloating from '../components/ui/SelectFloating';
import Toolbar from '../components/ui/Toolbar';
import Pagination from '../components/ui/Pagination';
import { Table, Thead, Th, Tbody, Tr, Td } from '../components/ui/Table';
import { useTheme } from '../context/ThemeContext';

interface Course {
  id: string;
  courseCode: string;
  name: string;
  grade: string;
  specialty: string;
  status: string;
  hoursPerWeek: number;
}

const Courses: React.FC = () => {
  const [courses] = useState<Course[]>(coursesData as Course[]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isSpecialtyModalOpen, setIsSpecialtyModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // Specialties state
  const [specialties, setSpecialties] = useState<string[]>(['Matemáticas', 'Lenguaje', 'Ciencias', 'Historia', 'Inglés']);
  const [newSpecialty, setNewSpecialty] = useState('');

  const filteredCourses = courses.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination (max 10 items per page)
  const {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    paginatedData,
  } = usePagination(filteredCourses, 5);

  const openNewCourseModal = () => {
    setEditingCourse(null);
    setIsCourseModalOpen(true);
  };

  const openEditCourseModal = (course: Course) => {
    setEditingCourse(course);
    setIsCourseModalOpen(true);
  };

  const handleCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    setIsCourseModalOpen(false);
  };

  const handleAddSpecialty = () => {
    const trimmed = newSpecialty.trim();
    if (trimmed && !specialties.includes(trimmed)) {
      setSpecialties([...specialties, trimmed]);
      setNewSpecialty('');
    }
  };

  const handleRemoveSpecialty = (specToRemove: string) => {
    setSpecialties(specialties.filter(s => s !== specToRemove));
  };

  const {theme} = useTheme();

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-brand-gray-dark">Gestión de Cursos</h2>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
          <button
            onClick={() => setIsSpecialtyModalOpen(true)}
            className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded shadow-sm transition-colors font-medium flex items-center justify-center w-full sm:w-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
            </svg>
            Gestionar Especialidades
          </button>
          <button
            onClick={openNewCourseModal}
            className="bg-module-cursos hover:bg-yellow-600 text-white px-4 py-2 rounded shadow-sm transition-colors font-medium flex items-center justify-center w-full sm:w-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Nuevo Curso
          </button>
        </div>
      </div>

      {/* Filters & Table Card */}
      <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border overflow-hidden transition-colors">
        
        {/* Toolbar */}
        <Toolbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchPlaceholder="Buscar curso por nombre, código o especialidad..."
          focusColorClass="focus:border-module-cursos focus:ring-module-cursos"
          onFilterClick={() => setIsFilterModalOpen(true)}
        />

        {/* Table */}
        <Table>
          <Thead>
            <Th className="w-28">Código</Th>
            <Th>Curso</Th>
            <Th>Grado</Th>
            <Th>Especialidad</Th>
            <Th className="w-32">Estado</Th>
            <Th className="text-center w-32">Acciones</Th>
          </Thead>
          <Tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((course) => (
                <Tr key={course.id}>
                  <Td className="font-medium whitespace-nowrap">{course.courseCode}</Td>
                  <Td>
                    <div className="flex items-center">
                      <AvatarInitials firstName={course.name.split(' ')[0]} lastName={course.name.split(' ')[1] || ''} className="mr-3" />
                      <div>
                        <p className="font-bold text-brand-gray-dark">{course.name}</p>
                        <p className="text-xs text-brand-gray-light">{course.hoursPerWeek} horas / semana</p>
                      </div>
                    </div>
                  </Td>
                  <Td>{course.grade}</Td>
                  <Td>{course.specialty}</Td>
                  <Td>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center border ${course.status === 'Activo'
                      ? 'bg-state-active/10 text-state-active border-state-active/20'
                      : 'bg-state-danger/10 text-state-danger border-state-danger/20'
                      }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${course.status === 'Activo' ? 'bg-state-active' : 'bg-state-danger'}`}></span>
                      {course.status}
                    </span>
                  </Td>
                  <Td>
                    <div className="flex items-center justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openEditCourseModal(course)}
                        className="relative group/btn text-brand-gray-light hover:text-brand-blue transition-colors p-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                        </svg>
                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-gray-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg
                          ${theme === 'dark' && 'bg-gray-600'}
                        `}>
                          Editar Curso
                        </span>
                      </button>
                      <button className="relative group/btn text-brand-gray-light hover:text-state-danger transition-colors p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-gray-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg
                          ${theme === 'dark' && 'bg-gray-600'}
                        `}>
                          Eliminar
                        </span>
                      </button>
                    </div>
                  </Td>
                </Tr>
              ))
            ) : (
              <tr>
                <Td colSpan={6} className="text-center text-brand-gray-light">
                  No se encontraron cursos con el término "{searchTerm}".
                </Td>
              </tr>
            )}
          </Tbody>
        </Table>
        
        {/* Pagination */}
        <Pagination
          totalItems={filteredCourses.length}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onLimitChange={setItemsPerPage}
          colorClass="bg-module-cursos border-module-cursos"
        />
      </div>

      {/* --- MODALS --- */}

      {/* 1. Course Modal (New / Edit) */}
      <Modal
        isOpen={isCourseModalOpen}
        onClose={() => setIsCourseModalOpen(false)}
        title={editingCourse ? "Editar Curso" : "Nuevo Curso"}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleCourseSubmit} className="space-y-4">
          <div className={`grid grid-cols-1 ${editingCourse ? 'sm:grid-cols-2' : ''} gap-4`}>
            {editingCourse && (
              <InputFloating
                id="courseCode"
                type="text"
                label="Código"
                defaultValue={editingCourse.courseCode}
                disabled
                className="bg-brand-gray-bg cursor-not-allowed opacity-70"
              />
            )}
            <InputFloating
              id="name"
              type="text"
              label="Nombre del Curso"
              defaultValue={editingCourse?.name}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectFloating
              id="course_grade"
              label="Grado"
              defaultValue={editingCourse?.grade || ""}
              required
            >
              <option value="" disabled>Seleccione grado</option>
              <option value="1ro Secundaria">1ro Secundaria</option>
              <option value="2do Secundaria">2do Secundaria</option>
              <option value="3ro Secundaria">3ro Secundaria</option>
              <option value="4to Secundaria">4to Secundaria</option>
              <option value="5to Secundaria">5to Secundaria</option>
            </SelectFloating>
            
            <SelectFloating
              id="course_specialty"
              label="Especialidad"
              defaultValue={editingCourse?.specialty || ""}
              required
            >
              <option value="" disabled>Seleccione especialidad</option>
              {specialties.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </SelectFloating>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputFloating
              id="course_hours"
              type="number"
              min="1"
              max="40"
              label="Horas por Semana"
              defaultValue={editingCourse?.hoursPerWeek}
              required
            />
            
            <SelectFloating
              id="course_status"
              label="Estado"
              defaultValue={editingCourse?.status || "Activo"}
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </SelectFloating>
          </div>

          <div className="pt-4 border-t border-brand-gray-border flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsCourseModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium shadow-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-module-cursos hover:bg-yellow-600 text-white rounded transition-colors text-sm font-medium shadow-sm"
            >
              {editingCourse ? "Guardar Cambios" : "Crear Curso"}
            </button>
          </div>
        </form>
      </Modal>

      {/* 2. Filters Modal */}
      <Modal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Filtros Avanzados"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <SelectFloating
            id="filterGrade"
            label="Grado Escolar"
            defaultValue="all"
          >
            <option value="all">Todos los grados</option>
            <option value="1ro Secundaria">1ro Secundaria</option>
            <option value="2do Secundaria">2do Secundaria</option>
          </SelectFloating>
          
          <SelectFloating
            id="filterSpecialty"
            label="Especialidad"
            defaultValue="all"
          >
            <option value="all">Todas las especialidades</option>
            {specialties.map(spec => (
              <option key={`filter-${spec}`} value={spec}>{spec}</option>
            ))}
          </SelectFloating>

          <SelectFloating
            id="filterEstado"
            label="Estado"
            defaultValue="all"
          >
            <option value="all">Cualquier estado</option>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
          </SelectFloating>

          <div className="pt-4 border-t border-brand-gray-border flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsFilterModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium shadow-sm"
            >
              Restablecer
            </button>
            <button
              type="button"
              onClick={() => setIsFilterModalOpen(false)}
              className="px-4 py-2 bg-brand-gray-dark hover:bg-black dark:hover:bg-brand-gray-border text-white rounded transition-colors text-sm font-medium shadow-sm"
            >
              Aplicar Filtros
            </button>
          </div>
        </div>
      </Modal>

      {/* 3. Manage Specialties Modal */}
      <Modal
        isOpen={isSpecialtyModalOpen}
        onClose={() => setIsSpecialtyModalOpen(false)}
        title="Gestionar Especialidades"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm text-brand-gray-light">
            Aquí podrás agregar, editar o eliminar las especialidades disponibles para los cursos y profesores.
          </p>
          
          <div className="flex gap-2">
            <InputFloating
              id="new_specialty"
              type="text"
              label="Nueva Especialidad"
              value={newSpecialty}
              onChange={(e) => setNewSpecialty(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSpecialty()}
            />
            <button 
              type="button"
              onClick={handleAddSpecialty}
              className="px-4 py-2 bg-brand-gray-dark hover:bg-black dark:hover:bg-brand-gray-border text-white rounded transition-colors text-sm font-medium shadow-sm whitespace-nowrap"
            >
              Agregar
            </button>
          </div>

          <div className="border border-brand-gray-border rounded mt-4 max-h-60 overflow-y-auto">
            <ul className="divide-y divide-brand-gray-border">
              {specialties.map(spec => (
                <li key={spec} className="px-4 py-3 flex justify-between items-center hover:bg-brand-gray-bg transition-colors">
                  <span className="text-sm text-brand-gray-dark font-medium">{spec}</span>
                  <button 
                    onClick={() => handleRemoveSpecialty(spec)}
                    className="text-brand-gray-light hover:text-state-danger transition-colors p-1 rounded"
                    title="Eliminar especialidad"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-brand-gray-border flex justify-end">
            <button
              type="button"
              onClick={() => setIsSpecialtyModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium shadow-sm"
            >
              Cerrar
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default Courses;
