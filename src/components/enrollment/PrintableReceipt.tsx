import PrintableHeader from '../shared/PrintableHeader';

interface PrintableReceiptProps {
  currentYear: number;
  selectedStudent: any;
  studentForm: {
    firstName: string;
    lastName: string;
    documentType: string;
    documentNumber: string;
    email: string;
    gender: string;
  };
  isNewStudent: boolean;
  academicForm: {
    level: string;
  };
  selectedGradeName: string;
  selectedSectionName: string;
  selectedSectionCourseCount?: number;
  guardianForm: {
    firstName: string;
    lastName: string;
    relationship: string;
    phone: string;
    documentType: string;
    documentNumber: string;
  };
  paymentForm: {
    enrollmentFee: number;
    tuitionFee: number;
    discount: number;
    method: string;
    voucherNumber: string;
    bankName: string;
  };
}

const PrintableReceipt: React.FC<PrintableReceiptProps> = ({
  currentYear,
  selectedStudent,
  studentForm,
  isNewStudent,
  academicForm,
  selectedGradeName,
  selectedSectionName,
  selectedSectionCourseCount,
  guardianForm,
  paymentForm,
}) => {
  const docNumber = `MAT-${currentYear}-000${selectedStudent?.id || '901'}`;

  return (
    <div className="hidden print:block bg-white text-black p-8 font-serif w-full max-w-3xl mx-auto leading-relaxed border-4 border-double border-gray-400">
      
      {/* Membrete Oficial Compartido */}
      <PrintableHeader
        title="FICHA OFICIAL DE MATRÍCULA"
        documentNumber={docNumber}
        subtitle="Institución Educativa Particular"
        nodeText="SaaS Subdomain: urby-college.aula-virtual.pro"
      />

      {/* Introduction */}
      <p className="text-sm text-justify text-gray-800 mb-6 leading-relaxed">
        Por la presente constancia se certifica que el estudiante indicado a continuación se encuentra formalmente matriculado y registrado en los padrones académicos de <strong>Urby College</strong> para el periodo lectivo correspondiente al año <strong>{currentYear}</strong>, en plena observancia de las normativas vigentes de la institución.
      </p>

      {/* Section 1: Student Information */}
      <div className="space-y-4 mb-6">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-800 border-b border-gray-400 pb-1">I. Datos del Estudiante</h3>
        <table className="w-full text-sm">
          <tbody>
            <tr>
              <td className="py-1.5 w-1/3 text-gray-500 uppercase font-semibold text-xs">Nombres y Apellidos:</td>
              <td className="py-1.5 font-bold text-gray-900">{studentForm.firstName} {studentForm.lastName}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Documento de Identidad:</td>
              <td className="py-1.5 font-medium text-gray-800">{studentForm.documentType} - {studentForm.documentNumber}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Código Académico:</td>
              <td className="py-1.5 font-bold text-brand-blue">{selectedStudent?.studentCode || 'STU-2026-901'}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Correo Institucional:</td>
              <td className="py-1.5 font-medium text-gray-800">{studentForm.email || 'correo@colegio.edu.pe'}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Género:</td>
              <td className="py-1.5 font-medium text-gray-800">{isNewStudent ? studentForm.gender : selectedStudent?.gender || 'Masculino'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Section 2: Academic Assignment */}
      <div className="space-y-4 mb-6">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-800 border-b border-gray-400 pb-1">II. Asignación Académica</h3>
        <table className="w-full text-sm">
          <tbody>
            <tr>
              <td className="py-1.5 w-1/3 text-gray-500 uppercase font-semibold text-xs">Nivel Educativo:</td>
              <td className="py-1.5 font-medium text-gray-800 uppercase">{academicForm.level}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Grado de Estudios:</td>
              <td className="py-1.5 font-bold text-gray-900">{selectedGradeName || 'Grado'}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Sección Asignada:</td>
              <td className="py-1.5 font-bold text-gray-900">{selectedSectionName || 'Sección'}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Cantidad de Asignaturas:</td>
              <td className="py-1.5 font-medium text-gray-800">{selectedSectionCourseCount || 10} Cursos de Plan Regular</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Section 3: Guardian Details */}
      <div className="space-y-4 mb-6">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-800 border-b border-gray-400 pb-1">III. Datos del Apoderado Legal</h3>
        <table className="w-full text-sm">
          <tbody>
            <tr>
              <td className="py-1.5 w-1/3 text-gray-500 uppercase font-semibold text-xs">Nombres y Apellidos:</td>
              <td className="py-1.5 font-bold text-gray-900">{guardianForm.firstName} {guardianForm.lastName}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Parentesco / Relación:</td>
              <td className="py-1.5 font-medium text-gray-800">{guardianForm.relationship}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Contacto Telefónico:</td>
              <td className="py-1.5 font-medium text-gray-800">{guardianForm.phone}</td>
            </tr>
            <tr>
              <td className="py-1.5 text-gray-500 uppercase font-semibold text-xs">Documento de Identidad:</td>
              <td className="py-1.5 font-medium text-gray-800">{guardianForm.documentType} - {guardianForm.documentNumber}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Section 4: Billing Details */}
      <div className="space-y-4 mb-12">
        <h3 className="text-xs font-black uppercase tracking-wider text-gray-800 border-b border-gray-400 pb-1">IV. Transacción y Estructura de Pagos</h3>
        <table className="w-full text-sm border border-gray-300">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-300">
              <th className="text-left py-2 px-3 text-xs uppercase font-bold text-gray-700">Concepto</th>
              <th className="text-right py-2 px-3 text-xs uppercase font-bold text-gray-700">Monto Unitario</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <tr>
              <td className="py-2 px-3 text-gray-800 font-medium">Derecho de Matrícula Ordinaria {currentYear}</td>
              <td className="py-2 px-3 text-right text-gray-800">S/. {paymentForm.enrollmentFee.toFixed(2)}</td>
            </tr>
            <tr>
              <td className="py-2 px-3 text-gray-800 font-medium">Pensión de Estudios Adelantada (Marzo)</td>
              <td className="py-2 px-3 text-right text-gray-800">S/. {paymentForm.tuitionFee.toFixed(2)}</td>
            </tr>
            {paymentForm.discount > 0 && (
              <tr className="text-red-700">
                <td className="py-2 px-3 font-semibold">Descuento de Admisión Especial</td>
                <td className="py-2 px-3 text-right font-semibold">- S/. {paymentForm.discount.toFixed(2)}</td>
              </tr>
            )}
            <tr className="bg-gray-50 font-bold border-t border-gray-400">
              <td className="py-2 px-3 uppercase text-xs tracking-wider text-gray-700">Total Inicial Cancelado</td>
              <td className="py-2 px-3 text-right text-base text-gray-900">S/. {(paymentForm.enrollmentFee + paymentForm.tuitionFee - paymentForm.discount).toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
        <p className="text-xs text-gray-500 italic mt-1">
          Método de registro: {paymentForm.method} 
          {paymentForm.voucherNumber && ` | Nro. Ref: ${paymentForm.voucherNumber}`}
          {paymentForm.method === 'Transferencia' && ` (${paymentForm.bankName})`}
          {` | Estado: ${paymentForm.method === 'Pendiente' ? 'Pendiente por Regularizar' : paymentForm.method === 'Exonerado' ? 'Exonerado Administrativo' : 'Registrado y Verificado'}`}
        </p>
      </div>

      {/* Section 5: Signatures */}
      <div className="grid grid-cols-2 gap-8 text-center pt-8 border-t border-gray-300">
        <div className="flex flex-col items-center">
          <div className="w-40 border-b border-gray-400 mb-2"></div>
          <p className="text-xs font-bold text-gray-800 uppercase">Firma del Apoderado</p>
          <p className="text-[10px] text-gray-500 mt-1">DNI: {guardianForm.documentNumber}</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-40 border-b border-gray-400 mb-2"></div>
          <p className="text-xs font-bold text-gray-800 uppercase">Secretaría Urby College</p>
          <p className="text-[10px] text-gray-500 mt-1">Sello Oficial Registrado Digitalmente</p>
        </div>
      </div>

    </div>
  );
};

export default PrintableReceipt;
