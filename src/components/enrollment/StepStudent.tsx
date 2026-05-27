import React from 'react';
import InputFloating from '../ui/InputFloating';
import SelectFloating from '../ui/SelectFloating';
import AvatarInitials from '../ui/AvatarInitials';

export interface Student {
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

interface StepStudentProps {
  isNewStudent: boolean;
  setIsNewStudent: (val: boolean) => void;
  searchStudent: string;
  setSearchStudent: (val: string) => void;
  selectedStudent: Student | null;
  setSelectedStudent: (student: Student | null) => void;
  studentForm: {
    firstName: string;
    lastName: string;
    documentType: string;
    documentNumber: string;
    email: string;
    gender: string;
  };
  setStudentForm: React.Dispatch<React.SetStateAction<{
    firstName: string;
    lastName: string;
    documentType: string;
    documentNumber: string;
    email: string;
    gender: string;
  }>>;
  allStudents: Student[];
}

const StepStudent: React.FC<StepStudentProps> = ({
  isNewStudent,
  setIsNewStudent,
  searchStudent,
  setSearchStudent,
  selectedStudent,
  setSelectedStudent,
  studentForm,
  setStudentForm,
  allStudents,
}) => {
  // Filter students for search
  const filteredStudents = allStudents.filter(s =>
    !selectedStudent &&
    searchStudent &&
    (s.firstName.toLowerCase().includes(searchStudent.toLowerCase()) ||
     s.lastName.toLowerCase().includes(searchStudent.toLowerCase()) ||
     s.studentCode.toLowerCase().includes(searchStudent.toLowerCase()) ||
     s.documentNumber.includes(searchStudent))
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-brand-gray-dark mb-1">Paso 1: Información del Estudiante</h3>
        <p className="text-sm text-brand-gray-light">Selecciona si el alumno ya cuenta con registro previo en el sistema o es un ingreso nuevo.</p>
      </div>

      <div className="flex gap-4 border-b border-brand-gray-border pb-4">
        <label className="flex items-center space-x-2 cursor-pointer font-medium text-brand-gray-dark">
          <input
            type="radio"
            name="studentType"
            checked={!isNewStudent}
            onChange={() => {
              setIsNewStudent(false);
              setSelectedStudent(null);
            }}
            className="text-module-matricula focus:ring-module-matricula"
          />
          <span>Alumno Existente (Reingreso)</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer font-medium text-brand-gray-dark">
          <input
            type="radio"
            name="studentType"
            checked={isNewStudent}
            onChange={() => {
              setIsNewStudent(true);
              setSelectedStudent(null);
              setStudentForm({
                firstName: '',
                lastName: '',
                documentType: 'DNI',
                documentNumber: '',
                email: '',
                gender: 'Masculino',
              });
            }}
            className="text-module-matricula focus:ring-module-matricula"
          />
          <span>Alumno Nuevo (Ingreso Regular)</span>
        </label>
      </div>

      {!isNewStudent ? (
        <div className="space-y-4">
          <div className="relative">
            <InputFloating
              id="search"
              label="Buscar por Código, DNI o Nombres..."
              value={searchStudent}
              onChange={(e) => setSearchStudent(e.target.value)}
            />
          </div>

          {filteredStudents.length > 0 && (
            <div className="border border-brand-gray-border rounded-md max-h-52 overflow-y-auto divide-y divide-brand-gray-border">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  onClick={() => {
                    setSelectedStudent(student);
                    setStudentForm({
                      firstName: student.firstName,
                      lastName: student.lastName,
                      documentType: student.documentType,
                      documentNumber: student.documentNumber,
                      email: student.email,
                      gender: student.gender || 'Masculino',
                    });
                    
                  }}
                  className="p-3 hover:bg-brand-gray-bg cursor-pointer flex justify-between items-center transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <AvatarInitials firstName={student.firstName} lastName={student.lastName} />
                    <div>
                      <p className="font-bold text-sm text-brand-gray-dark">{student.firstName} {student.lastName}</p>
                      <p className="text-xs text-brand-gray-light">Cód: {student.studentCode} | Doc: {student.documentNumber}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-brand-blue bg-brand-blue/10 px-2.5 py-1 rounded-full border border-brand-blue/20">Seleccionar</span>
                </div>
              ))}
            </div>
          )}

          {selectedStudent && (
            <div className="bg-brand-gray-bg/30 border border-brand-gray-border rounded-lg p-5 flex-col items-end md:flex-row space-y-4 md:items-center justify-between animate-in fade-in duration-200">
              <div className="flex items-center space-x-4">
                <AvatarInitials firstName={selectedStudent.firstName} lastName={selectedStudent.lastName} size="lg" />
                <div>
                  <p className="font-bold text-brand-gray-dark text-base">{selectedStudent.firstName} {selectedStudent.lastName}</p>
                  <p className="text-sm text-brand-gray-light">Código: <span className="font-semibold text-brand-gray-dark">{selectedStudent.studentCode}</span></p>
                  <p className="text-xs text-brand-gray-light">{selectedStudent.documentType}: {selectedStudent.documentNumber} | {selectedStudent.email}</p>
                </div>
              </div>
              
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="text-state-danger hover:text-red-700 text-sm w-fit block ml-auto font-semibold transition-colors"
              >
                Cambiar Alumno
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in slide-in-from-top duration-300">
          <InputFloating
            id="std_firstName"
            label="Nombres del Estudiante"
            value={studentForm.firstName}
            onChange={(e) => setStudentForm(prev => ({ ...prev, firstName: e.target.value }))}
            required
          />
          <InputFloating
            id="std_lastName"
            label="Apellidos del Estudiante"
            value={studentForm.lastName}
            onChange={(e) => setStudentForm(prev => ({ ...prev, lastName: e.target.value }))}
            required
          />
          <SelectFloating
            id="std_docType"
            label="Tipo de Documento"
            value={studentForm.documentType}
            onChange={(e) => setStudentForm(prev => ({
              ...prev,
              documentType: e.target.value,
              documentNumber: '',
            }))}
            required
          >
            <option value="DNI">DNI (Perú)</option>
            <option value="CE">Carnet de Extranjería</option>
            <option value="Pasaporte">Pasaporte</option>
          </SelectFloating>
          <InputFloating
            id="student_docNum"
            label="Número de Documento"
            type="text"
            inputMode="numeric"
            maxLength={
              studentForm.documentType === 'DNI'
                ? 8
                : studentForm.documentType === 'CE'
                ? 10
                : 9
            }
            value={studentForm.documentNumber}
            onChange={(e) => {
              const max =
                studentForm.documentType === 'DNI'
                  ? 8
                  : studentForm.documentType === 'CE'
                  ? 10
                  : 9;

              const sanitized =
                studentForm.documentType === 'Pasaporte'
                  ? e.target.value.replace(/[^a-zA-Z0-9]/g, '')
                  : e.target.value.replace(/\D/g, '');

              setStudentForm(prev => ({
                ...prev,
                documentNumber: sanitized.slice(0, max),
              }));
            }}
            required
          />
          <SelectFloating
            id="std_gender"
            label="Género"
            value={studentForm.gender}
            onChange={(e) => setStudentForm(prev => ({ ...prev, gender: e.target.value }))}
            required
          >
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
          </SelectFloating>
          <InputFloating
            id="std_email"
            label="Email del Estudiante"
            type="email"
            value={studentForm.email}
            onChange={(e) => setStudentForm(prev => ({ ...prev, email: e.target.value }))}
            required
          />
        </div>
      )}
    </div>
  );
};

export default StepStudent;
