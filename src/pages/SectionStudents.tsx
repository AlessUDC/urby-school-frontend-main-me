import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePagination } from '../hooks/usePagination';
import academicData from '../data/academic.json';
import allStudents from '../data/students.json';
import { Table, Thead, Tbody, Tr, Th, Td } from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import InputFloating from '../components/ui/InputFloating';
import Pagination from '../components/ui/Pagination';

const SectionStudents = () => {
  const { level, gradeId, sectionId } = useParams();
  const navigate = useNavigate();

  // Find section info
  const grade = (academicData as any)[level || '']?.find((g: any) => g.id === gradeId);
  const section = grade?.sections?.find((s: any) => s.id === sectionId);

  // States
  const [enrolledStudents, setEnrolledStudents] = useState<any[]>(allStudents.slice(0, 1000)); // Dummy initial enrolled
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Not enrolled students (dummy logic: all students minus enrolled ones based on ID)
  const enrolledIds = enrolledStudents.map(s => s.id);
  const availableStudents = allStudents.filter(s => !enrolledIds.includes(s.id) && 
    (s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
     s.lastName.toLowerCase().includes(searchTerm.toLowerCase())));

  const handleEnroll = (student: any) => {
    setEnrolledStudents([...enrolledStudents, student]);
  };

  const handleRemove = (studentId: string) => {
    if(window.confirm('¿Desea remover a este alumno de la sección?')) {
      setEnrolledStudents(enrolledStudents.filter(s => s.id !== studentId));
    }
  };

  const {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    paginatedData,
  } = usePagination(enrolledStudents, 5);

  if (!section) return <div className="p-8 text-center text-state-danger">Sección no encontrada.</div>;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
      {/* Header with Back Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <button 
            onClick={() => navigate(`/academico/${level}`)}
            className="flex items-center text-sm font-medium text-brand-blue hover:text-blue-700 mb-2 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Volver a {level}
          </button>
          <h2 className="text-2xl font-bold text-brand-gray-dark">
            Alumnos Matriculados - {section.name}
          </h2>
          <p className="text-brand-gray-light text-sm mt-1">{grade?.name} • Nivel {level}</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-brand-blue hover:bg-blue-700 text-white px-5 py-2 rounded shadow-sm transition-colors font-medium flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Matricular Alumno
        </button>
      </div>

      {/* Enrolled Students Table */}
      <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border overflow-hidden">
        {enrolledStudents.length === 0 ? (
          <p className="text-brand-gray-light text-center py-8 p-6">No hay alumnos matriculados en esta sección.</p>
        ) : (
          <>
            <Table>
              <Thead>
                <Th>Nombre Completo</Th>
                <Th>Documento</Th>
                <Th>Estado</Th>
                <Th className="text-right">Acciones</Th>
              </Thead>
              <Tbody>
                {paginatedData.map((student) => (
                  <Tr key={student.id}>
                    <Td>
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue font-bold text-xs uppercase">
                          {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                        </div>
                        <span className="font-medium text-brand-gray-dark">{student.firstName} {student.lastName}</span>
                      </div>
                    </Td>
                    <Td>{student.documentNumber}</Td>
                    <Td>
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-medium px-2.5 py-0.5 rounded-full border border-emerald-200">
                        Regular
                      </span>
                    </Td>
                    <Td className="text-right">
                      <button 
                        onClick={() => handleRemove(student.id)}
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
              totalItems={enrolledStudents.length}
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onLimitChange={setItemsPerPage}
              colorClass="bg-module-alumnos border-module-alumnos"
            />
          </>
        )}
      </div>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Matricular Nuevo Alumno"
        maxWidth="max-w-xl"
      >
        <div className="space-y-4">
          <InputFloating
            id="search_student"
            label="Buscar por nombre o apellido..."
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="max-h-60 overflow-y-auto border border-brand-gray-border rounded mt-2">
            <ul className="divide-y divide-brand-gray-border">
              {availableStudents.length === 0 ? (
                <li className="px-4 py-6 text-center text-brand-gray-light text-sm">No se encontraron alumnos disponibles.</li>
              ) : (
                availableStudents.map(student => (
                  <li key={student.id} className="px-4 py-3 flex justify-between items-center hover:bg-brand-gray-bg transition-colors">
                    <div>
                      <p className="font-medium text-brand-gray-dark text-sm">{student.firstName} {student.lastName}</p>
                      <p className="text-xs text-brand-gray-light">Doc: {student.documentNumber}</p>
                    </div>
                    <button 
                      onClick={() => handleEnroll(student)}
                      className="px-3 py-1 bg-brand-gray-bg hover:bg-brand-blue hover:text-white text-brand-blue border border-brand-blue/30 rounded text-sm font-medium transition-colors"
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

export default SectionStudents;
