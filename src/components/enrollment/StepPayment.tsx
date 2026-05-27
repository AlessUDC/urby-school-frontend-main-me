import React from 'react';
import InputFloating from '../ui/InputFloating';
import SelectFloating from '../ui/SelectFloating';

interface StepPaymentProps {
  paymentForm: {
    method: string;
    voucherNumber: string;
    bankName: string;
    enrollmentFee: number;
    tuitionFee: number;
    discount: number;
    cardNumber: string;
    cardName: string;
    cardExpiry: string;
    cardCvv: string;
  };
  setPaymentForm: React.Dispatch<React.SetStateAction<{
    method: string;
    voucherNumber: string;
    bankName: string;
    enrollmentFee: number;
    tuitionFee: number;
    discount: number;
    cardNumber: string;
    cardName: string;
    cardExpiry: string;
    cardCvv: string;
  }>>;
  discountType: string;
  handleDiscountTypeChange: (type: string) => void;
  studentForm: {
    firstName: string;
    lastName: string;
  };
  selectedGradeName: string;
  selectedStudentId?: string;
}

const StepPayment: React.FC<StepPaymentProps> = ({
  paymentForm,
  setPaymentForm,
  discountType,
  handleDiscountTypeChange,
  studentForm,
  selectedGradeName,
  selectedStudentId,
}) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h3 className="text-lg font-bold text-brand-gray-dark mb-1">Paso 4: Tasas Financieras y Registro de Pago</h3>
        <p className="text-sm text-brand-gray-light">Define los montos de matrícula y pensión, aplica descuentos o becas, e ingresa el comprobante de pago verificado.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form Fields (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Configuración de Tasas */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-brand-gray-border/60 pb-2">
              <span className="w-1.5 h-3.5 bg-module-matricula rounded-full"></span>
              <h4 className="text-xs font-bold text-brand-gray-dark uppercase tracking-wider">1. Configuración de Conceptos</h4>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputFloating
                id="pay_enrollment_fee"
                label="Derecho de Matrícula (S/.)"
                type="number"
                value={paymentForm.enrollmentFee}
                onChange={(e) => setPaymentForm(prev => ({ ...prev, enrollmentFee: Number(e.target.value) }))}
                required
              />

              <InputFloating
                id="pay_tuition_fee"
                label="Pensión Mensual (S/.)"
                type="number"
                value={paymentForm.tuitionFee}
                onChange={(e) => setPaymentForm(prev => ({ ...prev, tuitionFee: Number(e.target.value) }))}
                required
              />

              <div className="sm:col-span-2">
                <SelectFloating
                  id="pay_discount_type"
                  label="Beca o Descuento Aplicado"
                  value={discountType}
                  onChange={(e) => handleDiscountTypeChange(e.target.value)}
                  required
                >
                  <option value="Ninguno">Sin Beca / Descuento (0%)</option>
                  <option value="Hermano">Descuento por Hermano (S/. 100.00)</option>
                  <option value="Media">Media Beca (S/. 225.00)</option>
                  <option value="Beca">Beca Completa (S/. 450.00)</option>
                  <option value="Personalizado">Descuento Personalizado</option>
                </SelectFloating>
              </div>

              {discountType === 'Personalizado' && (
                <div className="sm:col-span-2 animate-in slide-in-from-top duration-200">
                  <InputFloating
                    id="pay_custom_discount"
                    label="Monto Descuento Personalizado (S/.)"
                    type="number"
                    value={paymentForm.discount}
                    onChange={(e) => setPaymentForm(prev => ({ ...prev, discount: Number(e.target.value) }))}
                    required
                  />
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Registro del Comprobante */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center space-x-2 border-b border-brand-gray-border/60 pb-2">
              <span className="w-1.5 h-3.5 bg-brand-blue rounded-full"></span>
              <h4 className="text-xs font-bold text-brand-gray-dark uppercase tracking-wider">2. Registro de Comprobante</h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={paymentForm.method === 'Efectivo' || paymentForm.method === 'Transferencia' ? '' : 'sm:col-span-2'}>
                <SelectFloating
                  id="pay_method"
                  label="Método de Registro / Pago"
                  value={paymentForm.method}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, method: e.target.value, voucherNumber: '' }))}
                  required
                >
                  <option value="Efectivo">Pago en Caja (Efectivo)</option>
                  <option value="Transferencia">Depósito / Transferencia Bancaria</option>
                  <option value="Pendiente">Registrar Pendiente (Por Regularizar)</option>
                  <option value="Exonerado">Exonerado Administrativamente</option>
                </SelectFloating>
              </div>

              {paymentForm.method === 'Efectivo' && (
                <div className="animate-in slide-in-from-top duration-200">
                  <InputFloating
                    id="pay_receipt"
                    label="Nro. Recibo de Caja"
                    value={paymentForm.voucherNumber}
                    onChange={(e) => setPaymentForm(prev => ({ ...prev, voucherNumber: e.target.value }))}
                    required
                  />
                </div>
              )}

              {paymentForm.method === 'Transferencia' && (
                <div className="animate-in slide-in-from-top duration-200">
                  <SelectFloating
                    id="pay_bank"
                    label="Banco de Destino"
                    value={paymentForm.bankName}
                    onChange={(e) => setPaymentForm(prev => ({ ...prev, bankName: e.target.value }))}
                    required
                  >
                    <option value="BCP">Banco de Crédito (BCP)</option>
                    <option value="BBVA">BBVA Continental</option>
                    <option value="Interbank">Interbank</option>
                    <option value="Scotiabank">Scotiabank</option>
                  </SelectFloating>
                </div>
              )}

              {paymentForm.method === 'Transferencia' && (
                <div className="sm:col-span-2 animate-in slide-in-from-top duration-200">
                  <InputFloating
                    id="pay_voucher"
                    label="Nro. Operación / Voucher"
                    value={paymentForm.voucherNumber}
                    onChange={(e) => setPaymentForm(prev => ({ ...prev, voucherNumber: e.target.value }))}
                    required
                  />
                </div>
              )}

              {paymentForm.method === 'Pendiente' && (
                <div className="sm:col-span-2 bg-amber-50/60 border border-amber-200 text-xs text-amber-800 rounded-xl p-4 leading-relaxed animate-in slide-in-from-top duration-200">
                  <div className="flex items-center space-x-2 font-bold mb-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-amber-600">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    <span>Aviso de Saldo Pendiente</span>
                  </div>
                  La matrícula será procesada con costo inicial en cero. El saldo pendiente figurará automáticamente en la cuenta corriente del estudiante.
                </div>
              )}

              {paymentForm.method === 'Exonerado' && (
                <div className="sm:col-span-2 bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-800 rounded-xl p-4 leading-relaxed animate-in slide-in-from-top duration-200">
                  <div className="flex items-center space-x-2 font-bold mb-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-emerald-600">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    <span>Exoneración Autorizada</span>
                  </div>
                  Este registro se procesará sin cargos de matrícula por orden administrativa especial.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Premium Thermal Invoice Ticket (lg:col-span-5) */}
        <div className="lg:col-span-5 lg:pl-4">
          <div className="bg-brand-gray-bg/35 border border-brand-gray-border/80 rounded-2xl shadow-sm overflow-hidden relative">
            <div className="h-1.5 w-full bg-module-matricula"></div>
            
            <div className="p-6 space-y-6">
              {/* Header Details */}
              <div className="text-center space-y-1">
                <span className="font-extrabold text-sm text-brand-gray-dark tracking-wider uppercase block">URBY COLLEGE</span>
                <span className="text-[10px] text-brand-gray-light uppercase font-bold tracking-wider block">Pre-liquidación de Admisión</span>
                <div className="inline-block mt-2">
                  {paymentForm.method === 'Pendiente' ? (
                    <span className="bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Pendiente
                    </span>
                  ) : paymentForm.method === 'Exonerado' ? (
                    <span className="bg-blue-100 text-blue-800 border border-blue-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Exonerado
                    </span>
                  ) : (
                    <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Cancelado
                    </span>
                  )}
                </div>
              </div>

              {/* Invoice Metadata */}
              <div className="border-y border-brand-gray-border/60 py-3 text-[11px] text-brand-gray-light space-y-1">
                <div className="flex justify-between">
                  <span>Alumno:</span>
                  <span className="font-bold text-brand-gray-dark truncate max-w-[150px]">
                    {studentForm.firstName ? `${studentForm.firstName} ${studentForm.lastName}` : 'NUEVO ESTUDIANTE'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Grado:</span>
                  <span className="font-semibold text-brand-gray-dark">{selectedGradeName || 'Por asignar'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fecha Emisión:</span>
                  <span className="font-medium text-brand-gray-dark">{new Date().toLocaleDateString('es-PE')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Nro. Registro:</span>
                  <span className="font-mono font-bold text-brand-gray-dark">REC-2026-{Number(selectedStudentId || 100) + 120}</span>
                </div>
              </div>

              {/* Concepts breakdown */}
              <div className="space-y-3">
                <span className="text-[10px] font-bold text-brand-gray-light uppercase tracking-wider block">Detalle de Conceptos</span>
                
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-brand-gray-light">Derecho de Matrícula:</span>
                    <span className="font-bold text-brand-gray-dark">S/. {paymentForm.enrollmentFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-gray-light">Pensión Adelantada:</span>
                    <span className="font-bold text-brand-gray-dark">S/. {paymentForm.tuitionFee.toFixed(2)}</span>
                  </div>
                  {paymentForm.discount > 0 && (
                    <div className="flex justify-between text-state-danger font-medium">
                      <span>Beca / Descuento:</span>
                      <span>- S/. {paymentForm.discount.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Divider Dotted */}
              <div className="border-t border-dashed border-brand-gray-border/80"></div>

              {/* Grand Total */}
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-bold text-brand-gray-light uppercase tracking-wider block">Total</span>
                </div>
                <span className="text-xl font-extrabold text-emerald-600">
                  S/. {(paymentForm.enrollmentFee + paymentForm.tuitionFee - paymentForm.discount).toFixed(2)}
                </span>
              </div>

              {/* Receipt Footer Msg */}
              <div className="bg-brand-gray-bg/60 rounded-xl p-3.5 text-[10px] text-brand-gray-light text-center leading-relaxed italic">
                Este recibo constituye una pre-liquidación administrativa y sirve de soporte para la posterior emisión de la Boleta de Venta electrónica.
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StepPayment;
