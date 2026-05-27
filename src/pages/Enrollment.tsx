import React, { useState } from 'react';
import allStudents from '../data/students.json';
import academicData from '../data/academic.json';

// Import subcomponents
import EnrollmentSteps from '../components/enrollment/EnrollmentSteps';
import StepStudent from '../components/enrollment/StepStudent';
import type { Student } from '../components/enrollment/StepStudent';
import StepAcademic from '../components/enrollment/StepAcademic';
import StepGuardian from '../components/enrollment/StepGuardian';
import StepPayment from '../components/enrollment/StepPayment';
import StepConfirmation from '../components/enrollment/StepConfirmation';
import EnrollmentFooter from '../components/enrollment/EnrollmentFooter';
import PrintableReceipt from '../components/enrollment/PrintableReceipt';

const Enrollment: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isNewStudent, setIsNewStudent] = useState(false);
  const [searchStudent, setSearchStudent] = useState('');

  // Form State
  const [studentForm, setStudentForm] = useState({
    firstName: '',
    lastName: '',
    documentType: 'DNI',
    documentNumber: '',
    email: '',
    gender: 'Masculino',
  });

  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const [academicForm, setAcademicForm] = useState({
    level: 'primaria',
    gradeId: '',
    sectionId: '',
  });

  const [guardianForm, setGuardianForm] = useState({
    firstName: '',
    lastName: '',
    documentType: 'DNI',
    documentNumber: '',
    email: '',
    phone: '',
    relationship: 'Padre',
  });

  const [paymentForm, setPaymentForm] = useState({
    method: 'Efectivo',
    voucherNumber: '',
    bankName: 'BCP',
    enrollmentFee: 350,
    tuitionFee: 450,
    discount: 0,
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const [discountType, setDiscountType] = useState('Ninguno');

  const handleDiscountTypeChange = (type: string) => {
    setDiscountType(type);
    let disc = 0;
    if (type === 'Hermano') disc = 100;
    else if (type === 'Media') disc = 225;
    else if (type === 'Beca') disc = 450;
    setPaymentForm(prev => ({ ...prev, discount: disc }));
  };

  // Academic dropdown helpers
  const grades = (academicData as any)[academicForm.level] || [];
  const selectedGrade = grades.find((g: any) => g.id === academicForm.gradeId);
  const sections = selectedGrade?.sections || [];
  const selectedSection = sections.find((s: any) => s.id === academicForm.sectionId);

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handlePrint = () => {
    window.print();
  };

  const resetForm = () => {
    setStep(1);
    setIsNewStudent(false);
    setSearchStudent('');
    setSelectedStudent(null);
    setStudentForm({ firstName: '', lastName: '', documentType: 'DNI', documentNumber: '', email: '', gender: 'Masculino' });
    setAcademicForm({ level: 'primaria', gradeId: '', sectionId: '' });
    setGuardianForm({ firstName: '', lastName: '', documentType: 'DNI', documentNumber: '', email: '', phone: '', relationship: 'Padre' });
    setPaymentForm({ method: 'Efectivo', voucherNumber: '', bankName: 'BCP', cardNumber: '', cardName: '', cardExpiry: '', cardCvv: '', enrollmentFee: 350, tuitionFee: 450, discount: 0 });
    setDiscountType('Ninguno');
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* SCREEN CONTAINER (Hidden on Print) */}
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300 print:hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-brand-gray-dark">Proceso de Matrícula</h2>
            <p className="text-brand-gray-light text-sm mt-1">Registra nuevos estudiantes o matricula existentes en el ciclo académico activo.</p>
          </div>
          {step !== 5 && (
            <button
              type="button"
              onClick={resetForm}
              className="border border-brand-gray-border text-brand-gray-dark hover:bg-brand-gray-bg px-4 py-2 rounded text-sm font-medium transition-colors bg-surface shadow-sm"
            >
              Reiniciar Formulario
            </button>
          )}
        </div>

        {/* Wizard Steps indicator */}
        <EnrollmentSteps step={step} />

        {/* Wizard Steps content */}
        <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 sm:p-8">

            {/* STEP 1: STUDENT SELECTION */}
            {step === 1 && (
              <StepStudent
                isNewStudent={isNewStudent}
                setIsNewStudent={setIsNewStudent}
                searchStudent={searchStudent}
                setSearchStudent={setSearchStudent}
                selectedStudent={selectedStudent}
                setSelectedStudent={setSelectedStudent}
                studentForm={studentForm}
                setStudentForm={setStudentForm}
                allStudents={allStudents as Student[]}
              />
            )}

            {/* STEP 2: ACADEMIC ASSIGNMENT */}
            {step === 2 && (
              <StepAcademic
                academicForm={academicForm}
                setAcademicForm={setAcademicForm}
                academicData={academicData}
              />
            )}

            {/* STEP 3: GUARDIAN */}
            {step === 3 && (
              <StepGuardian
                guardianForm={guardianForm}
                setGuardianForm={setGuardianForm}
              />
            )}

            {/* STEP 4: PAYMENTS */}
            {step === 4 && (
              <StepPayment
                paymentForm={paymentForm}
                setPaymentForm={setPaymentForm}
                discountType={discountType}
                handleDiscountTypeChange={handleDiscountTypeChange}
                studentForm={studentForm}
                selectedGradeName={selectedGrade?.name || ''}
                selectedStudentId={selectedStudent?.id}
              />
            )}

            {/* STEP 5: CONFIRMATION / PRINT PREVIEW */}
            {step === 5 && (
              <StepConfirmation
                studentForm={studentForm}
                selectedGradeName={selectedGrade?.name || ''}
                selectedSectionName={selectedSection?.name || ''}
                selectedStudentCode={selectedStudent?.studentCode}
                guardianForm={guardianForm}
                paymentForm={paymentForm}
                handlePrint={handlePrint}
                resetForm={resetForm}
              />
            )}

          </div>

          {/* Footer Controls (Hidden in Step 5) */}
          <EnrollmentFooter
            step={step}
            handlePrev={handlePrev}
            handleNext={handleNext}
            isNewStudent={isNewStudent}
            selectedStudent={selectedStudent}
            studentForm={studentForm}
            academicForm={academicForm}
            guardianForm={guardianForm}
            paymentForm={paymentForm}
          />
        </div>
      </div>

      {/* ========================================================
          PRINT VIEW CONTAINER (Visible ONLY when printing)
          ======================================================== */}
      <PrintableReceipt
        currentYear={currentYear}
        selectedStudent={selectedStudent}
        studentForm={studentForm}
        isNewStudent={isNewStudent}
        academicForm={academicForm}
        selectedGradeName={selectedGrade?.name || ''}
        selectedSectionName={selectedSection?.name || ''}
        selectedSectionCourseCount={selectedSection?.courseCount}
        guardianForm={guardianForm}
        paymentForm={paymentForm}
      />
    </>
  );
};

export default Enrollment;
