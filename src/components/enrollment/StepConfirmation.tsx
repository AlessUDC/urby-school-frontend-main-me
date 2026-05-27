import React from 'react';
import { useTheme } from '../../context/ThemeContext';

interface StepConfirmationProps {
  studentForm: {
    firstName: string;
    lastName: string;
  };
  selectedGradeName: string;
  selectedSectionName: string;
  selectedStudentCode?: string;
  guardianForm: {
    firstName: string;
    lastName: string;
  };
  paymentForm: {
    enrollmentFee: number;
    tuitionFee: number;
  };
  handlePrint: () => void;
  resetForm: () => void;
}

const StepConfirmation: React.FC<StepConfirmationProps> = ({
  studentForm,
  selectedGradeName,
  selectedSectionName,
  selectedStudentCode,
  guardianForm,
  paymentForm,
  handlePrint,
  resetForm,
}) => {
  const { theme } = useTheme();

  return (
    <div className="space-y-6 text-center py-6">
      <div className="w-16 h-16 bg-module-matricula/20 text-module-matricula rounded-full flex items-center justify-center mx-auto">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
      </div>
      
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-brand-gray-dark">¡Matrícula Completada con Éxito!</h3>
        <p className="text-sm text-brand-gray-light max-w-md mx-auto">
          El alumno <strong>{studentForm.firstName} {studentForm.lastName}</strong> ha sido matriculado en {selectedGradeName || 'Grado'} - {selectedSectionName || 'Sección'}.
        </p>
      </div>

      {/* Resumen de la Matrícula */}
      <div className="border-t border-brand-gray-border/60 pt-6">
        {/* Header */}
        <div className="flex items-center justify-center mb-6">
          <div className="flex-col items-center gap-3">
            <h4 className="text-lg font-bold text-brand-gray-dark">
              Resumen de la Matrícula
            </h4>

            <p className="text-sm text-brand-gray-light mt-1">
              Información final registrada del proceso de matrícula.
            </p>
          </div>
        </div>

        {/* Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Código */}
          <div className="flex justify-center items-start gap-4 p-5 border-b md:border-r border-brand-gray-border/60">
            
            <div className="w-11 h-11 rounded-xl bg-brand-gray-bg/40 flex items-center justify-center text-module-matricula shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5h18M3 12h18m-18 4.5h18" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-brand-gray-light">
                Código del Alumno
              </p>

              <p className="text-lg font-bold text-brand-gray-dark mt-1">
                {selectedStudentCode || 'STU-2026-901'}
              </p>
            </div>
          </div>

          {/* Monto */}
          <div className="flex justify-center items-start gap-4 p-5 border-b border-brand-gray-border/60">

            <div className="w-11 h-11 rounded-xl bg-brand-gray-bg/40 flex items-center justify-center text-brand-blue shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m3-9H9m6 6H9" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-brand-gray-light">
                Monto de Operación
              </p>

              <p className="text-lg font-bold text-brand-blue mt-1">
                S/. {(paymentForm.enrollmentFee + paymentForm.tuitionFee).toFixed(2)}
              </p>
            </div>
          </div>

          {/* Grado */}
          <div className="flex justify-center items-start gap-4 p-5 border-b md:border-b-0 md:border-r border-brand-gray-border/60">

            <div className="w-11 h-11 rounded-xl bg-brand-gray-bg/40 flex items-center justify-center text-module-matricula shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14 3 9l9-5 9 5-9 5Zm0 0v6" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-brand-gray-light">
                Grado y Sección
              </p>

              <p className="text-base font-semibold text-brand-gray-dark mt-1">
                {selectedGradeName} • {selectedSectionName}
              </p>
            </div>
          </div>

          {/* Apoderado */}
          <div className="flex justify-center items-start gap-4 p-5">

            <div className="w-11 h-11 rounded-xl bg-brand-gray-bg/40 flex items-center justify-center text-module-matricula shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.118a7.5 7.5 0 0 1 15 0" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-brand-gray-light">
                Apoderado
              </p>

              <p className="text-base font-semibold text-brand-gray-dark mt-1">
                {guardianForm.firstName} {guardianForm.lastName}
              </p>
            </div>
          </div>

        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
        <button
          type="button"
          onClick={handlePrint}
          className={`
            hover:bg-black text-white px-5 py-2.5 rounded shadow-md transition-colors font-medium
            flex items-center justify-center ${theme === 'dark' ? 'bg-gray-600' : 'bg-gray-700 '}

          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.82l-.24.24c-1.31 1.31-3.44 1.31-4.75 0L1.5 13.82M6.72 13.82L15 5.54a2.24 2.24 0 113.16 3.16L9.88 17M6.72 13.82L9.88 17m0 0l.24-.24c1.31-1.31 1.31-3.44 0-4.75L6.72 13.82zm3.16 3.18L17 8.66m-1.5 11.25H21M17 19.91l.24-.24c.73-.73.73-1.92 0-2.65L15 15" />
          </svg>
          Imprimir Ficha Oficial
        </button>
        <button
          type="button"
          onClick={resetForm}
          className="bg-module-matricula hover:bg-emerald-600 text-white px-5 py-2.5 rounded shadow-md transition-colors font-medium"
        >
          Nueva Matrícula
        </button>
      </div>
    </div>
  );
};

export default StepConfirmation;
