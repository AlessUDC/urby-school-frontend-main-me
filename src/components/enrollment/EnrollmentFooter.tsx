import React from 'react';
import type { Student } from './StepStudent';

interface EnrollmentFooterProps {
  step: number;
  handlePrev: () => void;
  handleNext: () => void;
  isNewStudent: boolean;
  selectedStudent: Student | null;
  studentForm: {
    firstName: string;
    lastName: string;
    documentType: string;
    documentNumber: string;
  };
  academicForm: {
    gradeId: string;
    sectionId: string;
  };
  guardianForm: {
    firstName: string;
    lastName: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    email: string;
  };
  paymentForm: {
    method: string;
    voucherNumber: string;
    bankName: string;
  };
}

const EnrollmentFooter: React.FC<EnrollmentFooterProps> = ({
  step,
  handlePrev,
  handleNext,
  isNewStudent,
  selectedStudent,
  studentForm,
  academicForm,
  guardianForm,
  paymentForm,
}) => {
  if (step >= 5) return null;

  const isNextDisabled =
    (step === 1 && !isNewStudent && !selectedStudent) ||
    (step === 1 && isNewStudent && (
      !studentForm.firstName ||
      !studentForm.lastName ||
      !studentForm.documentNumber ||
      (
        studentForm.documentType === 'DNI' &&
        studentForm.documentNumber.length !== 8
      ) ||
      (
        studentForm.documentType === 'CE' &&
        studentForm.documentNumber.length !== 10
      ) ||
      (
        studentForm.documentType === 'Pasaporte' &&
        studentForm.documentNumber.length !== 9
      )
    )) ||
    (step === 2 && (!academicForm.gradeId || !academicForm.sectionId)) ||
    (step === 3 && (
      !guardianForm.firstName ||
      !guardianForm.lastName ||
      !guardianForm.phone ||
      !guardianForm.documentNumber ||
      !guardianForm.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guardianForm.email) ||
      (
        guardianForm.documentType === 'DNI' &&
        guardianForm.documentNumber.length !== 8
      ) ||
      (
        guardianForm.documentType === 'CE' &&
        guardianForm.documentNumber.length !== 10
      ) ||
      (
        guardianForm.documentType === 'Pasaporte' &&
        guardianForm.documentNumber.length !== 9
      )
    )) ||
    (step === 4 && (
      (paymentForm.method === 'Efectivo' && !paymentForm.voucherNumber) ||
      (paymentForm.method === 'Transferencia' && (!paymentForm.voucherNumber || !paymentForm.bankName))
    ));

  return (
    <div className="bg-brand-gray-bg/50 border-t border-brand-gray-border px-6 py-4 flex justify-between items-center transition-colors">
      <button
        type="button"
        onClick={handlePrev}
        disabled={step === 1}
        className={`px-4 py-2 border border-brand-gray-border bg-surface text-brand-gray-dark rounded transition-colors text-sm font-semibold shadow-sm flex items-center ${
          step === 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-brand-gray-bg'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Atrás
      </button>

      <button
        type="button"
        onClick={handleNext}
        disabled={isNextDisabled}
        className={`px-5 py-2 bg-module-matricula hover:bg-emerald-600 text-white rounded transition-colors text-sm font-semibold shadow-sm flex items-center ${
          isNextDisabled ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {step === 4 ? 'Confirmar y Registrar' : 'Siguiente'}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 ml-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </button>
    </div>
  );
};

export default EnrollmentFooter;
