import React, { useState } from 'react';
import { usePagination } from '../hooks/usePagination';
import teachersData from '../data/teachers.json';
import AvatarInitials from '../components/ui/AvatarInitials';
import Modal from '../components/ui/Modal';
import InputFloating from '../components/ui/InputFloating';
import SelectFloating from '../components/ui/SelectFloating';
import Toolbar from '../components/ui/Toolbar';
import Pagination from '../components/ui/Pagination';
import { Table, Thead, Th, Tbody, Tr, Td } from '../components/ui/Table';
import { useTheme } from '../context/ThemeContext';

interface Teacher {
  id: string;
  teacherCode: string;
  firstName: string;
  lastName: string;
  email: string;
  documentType: string;
  documentNumber: string;
  specialty: string;
  status: string;
  hireDate: string;
}

const Teachers: React.FC = () => {
  const [teachers] = useState<Teacher[]>(teachersData);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modals state
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [selectedScheduleTeacher, setSelectedScheduleTeacher] = useState<Teacher | null>(null);

  const filteredTeachers = teachers.filter(t =>
    t.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.teacherCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.documentNumber.includes(searchTerm)
  );

  // Pagination (max 10 items per page)
  const {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    paginatedData,
  } = usePagination(filteredTeachers, 5);

  const openNewTeacherModal = () => {
    setEditingTeacher(null);
    setIsTeacherModalOpen(true);
  };

  const openEditTeacherModal = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setIsTeacherModalOpen(true);
  };

  const openScheduleModal = (teacher: Teacher) => {
    setSelectedScheduleTeacher(teacher);
    setIsScheduleModalOpen(true);
  };

  const handleTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    setIsTeacherModalOpen(false);
  };

  const {theme} = useTheme();

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-brand-gray-dark">Gestión de Profesores</h2>
        <button
          onClick={openNewTeacherModal}
          className="bg-module-profesores hover:bg-yellow-500 text-white px-4 py-2 rounded shadow-sm transition-colors font-medium flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nuevo Profesor
        </button>
      </div>

      {/* Filters & Table Card */}
      <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border overflow-hidden transition-colors">
        
        {/* Toolbar */}
        <Toolbar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchPlaceholder="Buscar profesor por nombre, email o código..."
          focusColorClass="focus:border-module-profesores focus:ring-module-profesores"
          onFilterClick={() => setIsFilterModalOpen(true)}
        />

        {/* Table */}
        <Table>
          <Thead>
            <Th className="w-28">Código</Th>
            <Th>Profesor</Th>
            <Th>Especialidad</Th>
            <Th className="w-32">Estado</Th>
            <Th className="text-center w-32">Acciones</Th>
          </Thead>
          <Tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((teacher) => (
                <Tr key={teacher.id}>
                  <Td className="font-medium whitespace-nowrap">{teacher.teacherCode}</Td>
                  <Td>
                    <div className="flex items-center">
                      <AvatarInitials firstName={teacher.firstName} lastName={teacher.lastName} className="mr-3" />
                      <div>
                        <p className="font-bold text-brand-gray-dark">{teacher.firstName} {teacher.lastName}</p>
                        <p className="text-xs text-brand-gray-light">{teacher.documentType}: {teacher.documentNumber} | {teacher.email}</p>
                      </div>
                    </div>
                  </Td>
                  <Td>{teacher.specialty}</Td>
                  <Td>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center border ${teacher.status === 'Activo'
                      ? 'bg-state-active/10 text-state-active border-state-active/20'
                      : 'bg-state-danger/10 text-state-danger border-state-danger/20'
                      }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${teacher.status === 'Activo' ? 'bg-state-active' : 'bg-state-danger'}`}></span>
                      {teacher.status}
                    </span>
                  </Td>
                  <Td>
                    <div className="flex items-center justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openScheduleModal(teacher)}
                        className="relative group/btn text-brand-gray-light hover:text-module-profesores transition-colors p-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-gray-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg
                          ${theme === 'dark' && 'bg-gray-600'}
                        `}>
                          Horario
                        </span>
                      </button>
                      <button
                        onClick={() => openEditTeacherModal(teacher)}
                        className="relative group/btn text-brand-gray-light hover:text-brand-blue transition-colors p-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
                        </svg>
                        <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-gray-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover/btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg
                          ${theme === 'dark' && 'bg-gray-600'}
                        `}>
                          Editar Profesor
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
                  No se encontraron profesores con el término "{searchTerm}".
                </Td>
              </tr>
            )}
          </Tbody>
        </Table>
        
        {/* Pagination */}
        <Pagination
          totalItems={filteredTeachers.length}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onLimitChange={setItemsPerPage}
          colorClass="bg-module-profesores border-module-profesores"
        />
      </div>

      {/* --- MODALS --- */}

      {/* 1. Teacher Modal (New / Edit) */}
      <Modal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
        title={editingTeacher ? "Editar Profesor" : "Nuevo Profesor"}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleTeacherSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputFloating
              id="firstName"
              type="text"
              label="Nombre"
              defaultValue={editingTeacher?.firstName}
              required
            />
            <InputFloating
              id="lastName"
              type="text"
              label="Apellidos"
              defaultValue={editingTeacher?.lastName}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectFloating
              id="documentType"
              label="Tipo de Documento"
              defaultValue={editingTeacher?.documentType || "DNI"}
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
              defaultValue={editingTeacher?.documentNumber}
              required
            />
          </div>

          <div className={`grid grid-cols-1 ${editingTeacher ? 'sm:grid-cols-2' : ''} gap-4`}>
            {editingTeacher && (
              <InputFloating
                id="teacherCode"
                type="text"
                label="Código"
                defaultValue={editingTeacher.teacherCode}
                disabled
                className="bg-brand-gray-bg cursor-not-allowed opacity-70"
              />
            )}
            <InputFloating
              id="teacher_email"
              type="email"
              label="Email"
              defaultValue={editingTeacher?.email}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SelectFloating
              id="teacher_specialty"
              label="Especialidad"
              defaultValue={editingTeacher?.specialty || ""}
              required
            >
              <option value="" disabled>Seleccione especialidad</option>
              <option value="Matemáticas">Matemáticas</option>
              <option value="Lenguaje">Lenguaje</option>
              <option value="Ciencias">Ciencias</option>
              <option value="Historia">Historia</option>
              <option value="Inglés">Inglés</option>
            </SelectFloating>
            
            <SelectFloating
              id="teacher_status"
              label="Estado"
              defaultValue={editingTeacher?.status || "Activo"}
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </SelectFloating>
          </div>

          <div className="pt-4 border-t border-brand-gray-border flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setIsTeacherModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium shadow-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-module-profesores hover:bg-yellow-500 text-white rounded transition-colors text-sm font-medium shadow-sm"
            >
              {editingTeacher ? "Guardar Cambios" : "Crear Profesor"}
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
            id="filterSpecialty"
            label="Especialidad"
            defaultValue="all"
          >
            <option value="all">Todas las especialidades</option>
            <option value="Matemáticas">Matemáticas</option>
            <option value="Lenguaje">Lenguaje</option>
            <option value="Ciencias">Ciencias</option>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputFloating
              id="filterDesde"
              type="date"
              label="Contratado (Desde)"
            />
            <InputFloating
              id="filterHasta"
              type="date"
              label="Contratado (Hasta)"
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

      {/* 3. Schedule Modal */}
      <Modal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        title={`Horario de Disponibilidad - ${selectedScheduleTeacher?.firstName}`}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-sm text-brand-gray-light mb-4">Configure las horas de disponibilidad para este profesor.</p>
          
          {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((day) => (
            <div key={day} className="flex items-center justify-between border-b border-brand-gray-border pb-3 last:border-0 last:pb-0">
              <div className="flex items-center">
                <input type="checkbox" id={`day_${day}`} className="mr-3 w-4 h-4 text-module-profesores border-brand-gray-border rounded focus:ring-module-profesores" defaultChecked={!['Sábado', 'Domingo'].includes(day)} />
                <label htmlFor={`day_${day}`} className="text-sm font-medium text-brand-gray-dark w-20">{day}</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="time" defaultValue="08:00" className="text-sm border border-brand-gray-border rounded px-2 py-1 focus:outline-none focus:border-module-profesores" />
                <span className="text-brand-gray-light text-xs">a</span>
                <input type="time" defaultValue="14:00" className="text-sm border border-brand-gray-border rounded px-2 py-1 focus:outline-none focus:border-module-profesores" />
              </div>
            </div>
          ))}

          <div className="pt-4 flex justify-end space-x-3">
            <button
              onClick={() => setIsScheduleModalOpen(false)}
              className="px-4 py-2 border border-brand-gray-border text-brand-gray-dark bg-surface hover:bg-brand-gray-bg rounded transition-colors text-sm font-medium shadow-sm"
            >
              Cancelar
            </button>
            <button
              onClick={() => setIsScheduleModalOpen(false)}
              className="px-4 py-2 bg-module-profesores hover:bg-yellow-500 text-white rounded transition-colors text-sm font-medium shadow-sm"
            >
              Guardar Horario
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default Teachers;
