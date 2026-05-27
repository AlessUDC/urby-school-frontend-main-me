import { useState } from 'react';

// Reusable Toggle Component
const Toggle = ({ label, description, enabled, onChange }: { label: string, description?: string, enabled: boolean, onChange: (val: boolean) => void }) => (
  <div className="flex items-center justify-between py-4 border-b border-brand-gray-border last:border-0">
    <div className="pr-4">
      <p className="font-medium text-brand-gray-dark">{label}</p>
      {description && <p className="text-sm text-brand-gray-light mt-0.5">{description}</p>}
    </div>
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 ${enabled ? 'bg-brand-blue' : 'bg-brand-gray-light'}`}
    >
      <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  </div>
);

const Settings = () => {
  // State for Educational Levels
  const [levels, setLevels] = useState({
    inicial: true,
    primaria: true,
    secundaria: true,
  });

  // State for Additional Modules
  const [modules, setModules] = useState({
    verano: false,
    academia: false,
    talleres: true,
  });

  // State for Academic Year
  const [academicYear, setAcademicYear] = useState('2026');

  // State for Enrollment Settings
  const [enrollment, setEnrollment] = useState({
    allowLate: false,
    requireAdmissionFee: true,
  });

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-brand-gray-dark">Configuración General</h2>
          <p className="text-brand-gray-light text-sm mt-1">Administra los módulos y parámetros operativos del sistema.</p>
        </div>
        <button
          className="bg-brand-blue hover:bg-blue-700 text-white px-5 py-2 rounded shadow-sm transition-colors font-medium flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0120.25 6v12A2.25 2.25 0 0118 20.25H6A2.25 2.25 0 013.75 18V6A2.25 2.25 0 016 3.75h1.5m9 0h-9" />
          </svg>
          Guardar Cambios
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Niveles Educativos */}
        <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-brand-blue">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-brand-gray-dark">Niveles Educativos</h3>
          </div>
          <p className="text-sm text-brand-gray-light mb-4">Activa los niveles que estarán disponibles para la matrícula de estudiantes en el año actual.</p>
          <div className="flex flex-col">
            <Toggle 
              label="Inicial (Pre-escolar)" 
              description="Estudiantes de 3 a 5 años"
              enabled={levels.inicial} 
              onChange={(val) => setLevels({...levels, inicial: val})} 
            />
            <Toggle 
              label="Primaria" 
              description="Estudiantes de 1ro a 6to grado"
              enabled={levels.primaria} 
              onChange={(val) => setLevels({...levels, primaria: val})} 
            />
            <Toggle 
              label="Secundaria" 
              description="Estudiantes de 1ro a 5to año"
              enabled={levels.secundaria} 
              onChange={(val) => setLevels({...levels, secundaria: val})} 
            />
          </div>
        </div>

        {/* Módulos Adicionales */}
        <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-purple-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 16.875h3.375m0 0h3.375m-3.375 0V13.5m0 3.375v3.375M6 10.5h2.25a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v2.25A2.25 2.25 0 006 10.5zm0 9.75h2.25A2.25 2.25 0 0010.5 18v-2.25a2.25 2.25 0 00-2.25-2.25H6a2.25 2.25 0 00-2.25 2.25V18A2.25 2.25 0 006 20.25zm9.75-9.75H18a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75h-2.25A2.25 2.25 0 0013.5 6v2.25a2.25 2.25 0 002.25 2.25z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-brand-gray-dark">Módulos de Extensión</h3>
          </div>
          <p className="text-sm text-brand-gray-light mb-4">Habilita programas académicos adicionales fuera de la currícula regular.</p>
          <div className="flex flex-col">
            <Toggle 
              label="Ciclo de Verano (Vacacional)" 
              description="Cursos de nivelación y adelanto entre Enero y Febrero"
              enabled={modules.verano} 
              onChange={(val) => setModules({...modules, verano: val})} 
            />
            <Toggle 
              label="Academia Pre-universitaria" 
              description="Preparación intensiva para exámenes de admisión"
              enabled={modules.academia} 
              onChange={(val) => setModules({...modules, academia: val})} 
            />
            <Toggle 
              label="Talleres Extracurriculares" 
              description="Deportes, arte y tecnología en horario alterno"
              enabled={modules.talleres} 
              onChange={(val) => setModules({...modules, talleres: val})} 
            />
          </div>
        </div>

        {/* Parámetros Operativos */}
        <div className="bg-surface rounded-lg shadow-[0px_3px_6px_#00000029] border border-brand-gray-border p-6">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-orange-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.389.44 1.002.12 1.45l-.527.737c-.25.35-.272.806-.107 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.109v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.107 1.204l.527.738c.32.447.269 1.06-.12 1.45l-.774.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.781.929l-.149.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.148-.894c-.071-.424-.384-.764-.781-.93-.398-.164-.854-.142-1.204.108l-.738.527c-.447.32-1.06.269-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.109v-1.094c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.107-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.929l.15-.894z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-brand-gray-dark">Parámetros Operativos</h3>
          </div>
          <p className="text-sm text-brand-gray-light mb-4">Define los valores base para la operatividad del colegio en el ciclo actual.</p>
          
          <div className="space-y-5">
            <div className="relative group">
              <input
                type="text"
                id="academicYear"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-brand-gray-dark bg-transparent rounded-lg border-2 border-brand-gray-border appearance-none focus:outline-none focus:ring-0 focus:border-brand-blue peer transition-colors"
                placeholder=" "
              />
              <label
                htmlFor="academicYear"
                className="absolute text-sm text-brand-gray-light duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-surface px-2 peer-focus:px-2 peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1 font-medium"
              >
                Año Académico Activo
              </label>
            </div>

            <div className="flex flex-col border-t border-brand-gray-border pt-2">
              <Toggle 
                label="Matrículas Extemporáneas" 
                description="Permite registrar alumnos fuera de fecha con mora"
                enabled={enrollment.allowLate} 
                onChange={(val) => setEnrollment({...enrollment, allowLate: val})} 
              />
              <Toggle 
                label="Cuota de Ingreso (Nuevos)" 
                description="Habilita el cobro automático de admisión a nuevos estudiantes"
                enabled={enrollment.requireAdmissionFee} 
                onChange={(val) => setEnrollment({...enrollment, requireAdmissionFee: val})} 
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
