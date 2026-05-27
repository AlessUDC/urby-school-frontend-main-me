import React, { useState } from 'react';
import { usePagination } from '../hooks/usePagination';
import studentsData from '../data/students.json';
import AvatarInitials from '../components/ui/AvatarInitials';
import Modal from '../components/ui/Modal';
import InputFloating from '../components/ui/InputFloating';
import SelectFloating from '../components/ui/SelectFloating';
import Toolbar from '../components/ui/Toolbar';
import Pagination from '../components/ui/Pagination';
import { Table, Thead, Th, Tbody, Tr, Td } from '../components/ui/Table';
import { useTheme } from '../context/ThemeContext';

interface Student {
  id: string;
  studentCode: string;
  firstName: string;
  lastName: string;
  email: string;
  documentType: string;
  documentNumber: string;
  grade: string;
  status: string;
  enrollmentDate: string;
  gender?: string;
}

const Students: React.FC = () => {
  const [students] = useState<Student[]>(studentsData);
  const [searchTerm, setSearchTerm] = useState('');

  // Modals state
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedStudentForGuardian, setSelectedStudentForGuardian] = useState<Student | null>(null);

  const filteredStudents = students.filter(s =>
    s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.studentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.documentNumber.includes(searchTerm)
  );

  // Pagination (max 10 items per page)
  const {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    paginatedData,
  } = usePagination(filteredStudents, 5);

  const openNewStudentModal = () => {
    setEditingStudent(null);
    setIsStudentModalOpen(true);
  };

  const openEditStudentModal = (student: Student) => {
    setEditingStudent(student);
    setIsStudentModalOpen(true);
  };

  const openGuardianModal = (student: Student) => {
    setSelectedStudentForGuardian(student);
    setIsGuardianModalOpen(true);
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    setIsStudentModalOpen(false);
  };

  const {theme } = useTheme()

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-brand-gray-dark">Gestión de Alumnos</h2>
        <button
          onClick={openNewStudentModal}
          className="bg-module-alumnos hover:bg-yellow-500 text-white px-4 py-2 rounded shadow-sm transition-colors font-medium flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nuevo Alumno
        </button>
      </div>

      {/* Filters & Table Card */}
      <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border overflow-hidden transition-colors">
        {/* Toolbar */}
        <Toolbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchPlaceholder="Buscar alumno por nombre, email o ID..."
          focusColorClass="focus:border-module-alumnos focus:ring-module-alumnos"
          onFilterClick={() => setIsFilterModalOpen(true)}
        />

        {/* Table */}
        <Table>
          <Thead>
            <Th className="w-28">Código</Th>
            <Th>Alumno</Th>
            <Th>Grado</Th>
            <Th className="w-32">Estado</Th>
            <Th className="text-center w-40">Acciones</Th>
          </Thead>
          <Tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((student) => (
                <Tr key={student.id}>
                  <Td className="font-medium whitespace-nowrap">{student.studentCode}</Td>
                  <Td>
                    <div className="flex items-center">
                      <AvatarInitials firstName={student.firstName} lastName={student.lastName} className="mr-3" />
                      <div>
                        <p className="font-bold text-brand-gray-dark">{student.firstName} {student.lastName}</p>
                        <p className="text-xs text-brand-gray-light">{student.documentType}: {student.documentNumber} | {student.email} | Gen: {student.gender || 'Masculino'}</p>
                      </div>
                    </div>
                  </Td>
                  <Td>{student.grade}</Td>
                  <Td>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center border ${student.status === 'Activo'
                      ? 'bg-state-active/10 text-state-active border-state-active/20'
                      : 'bg-state-danger/10 text-state-danger border-state-danger/20'
                      }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${student.status === 'Activo' ? 'bg-state-active' : 'bg-state-danger'}`}></span>
                      {student.status}
                    </span>
                  </Td>
                  <Td>
                    <div className="flex items-center justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openGuardianModal(student)}
                        className="relative group/btn text-brand-gray-light hover:text-module-alumnos transition-colors p-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
                        </svg>
                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-gray-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg
${theme === 'dark' && 'bg-gray-600'}
`}>
                          Asignar Apoderado
                        </span>
                      </button>
                      <button
                        className="relative group/btn text-brand-gray-light hover:text-green-500 transition-colors p-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                        </svg>
                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-gray-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg
${theme === 'dark' && 'bg-gray-600'}
`}>
                          Pagos
                        </span>
                      </button>
                      <button
                        onClick={() => openEditStudentModal(student)}
                        className="relative group/btn text-brand-gray-light hover:text-brand-blue transition-colors p-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                        </svg>
                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-gray-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg
${theme === 'dark' && 'bg-gray-600'}
`}>
                          Editar Alumno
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
                <Td colSpan={5} className="text-center text-brand-gray-light">
                  No se encontraron alumnos con el término "{searchTerm}".
                </Td>
              </tr>
            )}
          </Tbody>
        </Table>
        
        {/* Pagination */}
        <Pagination
          totalItems={filteredStudents.length}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onLimitChange={setItemsPerPage}
          colorClass="bg-module-alumnos border-module-alumnos"
        />
      </div>

      {/* --- MODALS --- */}

      {/* 1. Student Modal (New / Edit) */}
      <Modal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        title={editingStudent ? "Editar Alumno" : "Nuevo Alumno"}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleStudentSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputFloating
              id="firstName"
              type="text"
              label="Nombre"
              defaultValue={editingStudent?.firstName}
              required
            />
            <InputFloating
              id="lastName"
              type="text"
              label="Apellidos"
              defaultValue={editingStudent?.lastName}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectFloating
              id="documentType"
              label="Tipo de Documento"
              defaultValue={editingStudent?.documentType || "DNI"}
              required
            >
              <option value="DNI">DNI</option>
              <option value="CE">Carnet de Extranjería</option>
              <option value="Pasaporte">Pasaporte</option>
            </SelectFloating>
            <InputFloating
              id="documentNumber"
              type="text"
              label="Número de Documento"
              defaultValue={editingStudent?.documentNumber}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectFloating
              id="student_gender"
              label="Género del Estudiante"
              defaultValue={editingStudent?.gender || "Masculino"}
              required
            >
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
            </SelectFloating>
            <InputFloating
              id="student_email"
              type="email"
              label="Email del Estudiante"
              defaultValue={editingStudent?.email}
              required
            />
          </div>

          {editingStudent && (
            <div className="animate-in slide-in-from-top duration-200">
              <InputFloating
                id="studentCode"
                type="text"
                label="Código de Estudiante"
                defaultValue={editingStudent.studentCode}
                disabled
                className="bg-brand-gray-bg cursor-not-allowed opacity-70"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectFloating
              id="student_grade"
              label="Grado"
              defaultValue={editingStudent?.grade || ""}
              required
            >
              <option value="" disabled>Seleccione un grado</option>
              <option value="1ro Secundaria">1ro Secundaria</option>
              <option value="2do Secundaria">2do Secundaria</option>
              <option value="3ro Secundaria">3ro Secundaria</option>
              <option value="4to Secundaria">4to Secundaria</option>
              <option value="5to Secundaria">5to Secundaria</option>
            </SelectFloating>

            <SelectFloating
              id="student_status"
              label="Estado"
              defaultValue={editingStudent?.status || "Activo"}
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </SelectFloating>
          </div>

          <div className="pt-4 border-t border-brand-gray-border flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsStudentModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium shadow-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-module-alumnos hover:bg-yellow-500 text-white rounded transition-colors text-sm font-medium shadow-sm"
            >
              {editingStudent ? "Guardar Cambios" : "Crear Alumno"}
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
            id="filterGrado"
            label="Grado Escolar"
            defaultValue="all"
          >
            <option value="all">Todos los grados</option>
            <option value="1">1ro Secundaria</option>
            <option value="2">2do Secundaria</option>
          </SelectFloating>

          <SelectFloating
            id="filterEstado"
            label="Estado de Matrícula"
            defaultValue="all"
          >
            <option value="all">Cualquier estado</option>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
          </SelectFloating>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputFloating
              id="filterDesde"
              type="date"
              label="Inscripción (Desde)"
            />
            <InputFloating
              id="filterHasta"
              type="date"
              label="Inscripción (Hasta)"
            />
          </div>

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

      {/* 3. Guardian Modal */}
      <Modal
        isOpen={isGuardianModalOpen}
        onClose={() => setIsGuardianModalOpen(false)}
        title={`Apoderado de ${selectedStudentForGuardian?.firstName}`}
        maxWidth="max-w-xl"
      >
        <form onSubmit={(e) => { e.preventDefault(); setIsGuardianModalOpen(false); }} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputFloating
              id="guardianFirstName"
              type="text"
              label="Nombres"
              required
            />
            <InputFloating
              id="guardianLastName"
              type="text"
              label="Apellidos"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputFloating
              id="guardianEmail"
              type="email"
              label="Email"
              required
            />
            <InputFloating
              id="guardianPhone"
              type="tel"
              label="Celular"
              required
            />
          </div>

          <div className="pt-4 border-t border-brand-gray-border flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsGuardianModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium shadow-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-module-alumnos hover:bg-yellow-500 text-white rounded transition-colors text-sm font-medium shadow-sm"
            >
              Registrar Apoderado
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default Students;
