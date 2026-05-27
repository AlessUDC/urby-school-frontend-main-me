import React from 'react';
import InputFloating from '../ui/InputFloating';
import SelectFloating from '../ui/SelectFloating';

interface StepGuardianProps {
  guardianForm: {
    firstName: string;
    lastName: string;
    relationship: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    email: string;
  };
  setGuardianForm: React.Dispatch<React.SetStateAction<{
    firstName: string;
    lastName: string;
    relationship: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    email: string;
  }>>;
}

const StepGuardian: React.FC<StepGuardianProps> = ({
  guardianForm,
  setGuardianForm,
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-brand-gray-dark mb-1">Paso 3: Información del Apoderado</h3>
        <p className="text-sm text-brand-gray-light">Registra la persona de contacto legal a cargo de las obligaciones del estudiante.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputFloating
          id="guard_firstName"
          label="Nombres del Apoderado"
          value={guardianForm.firstName}
          onChange={(e) => setGuardianForm(prev => ({ ...prev, firstName: e.target.value }))}
          required
        />
        <InputFloating
          id="guard_lastName"
          label="Apellidos del Apoderado"
          value={guardianForm.lastName}
          onChange={(e) => setGuardianForm(prev => ({ ...prev, lastName: e.target.value }))}
          required
        />
        <SelectFloating
          id="guard_relationship"
          label="Parentesco / Relación"
          value={guardianForm.relationship}
          onChange={(e) => setGuardianForm(prev => ({ ...prev, relationship: e.target.value }))}
          required
        >
          <option value="Padre">Padre</option>
          <option value="Madre">Madre</option>
          <option value="Apoderado">Tutor / Apoderado Legal</option>
          <option value="Otro">Otro Familiar</option>
        </SelectFloating>
        <InputFloating
          id="guard_phone"
          label="Celular / Teléfono"
          type="tel"
          value={guardianForm.phone}
          onChange={(e) => setGuardianForm(prev => ({ ...prev, phone: e.target.value }))}
          required
        />
        <SelectFloating
          id="guard_docType"
          label="Tipo de Documento"
          value={guardianForm.documentType}
          onChange={(e) => setGuardianForm(prev => ({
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
          id="guard_docNum"
          label="Número de Documento"
          type="text"
          inputMode="numeric"
          maxLength={
            guardianForm.documentType === 'DNI'
              ? 8
              : guardianForm.documentType === 'CE'
              ? 10
              : 9
          }
          value={guardianForm.documentNumber}
          onChange={(e) => {
            const max =
              guardianForm.documentType === 'DNI'
                ? 8
                : guardianForm.documentType === 'CE'
                ? 10
                : 9;

            const sanitized =
              guardianForm.documentType === 'Pasaporte'
                ? e.target.value.replace(/[^a-zA-Z0-9]/g, '')
                : e.target.value.replace(/\D/g, '');

            setGuardianForm(prev => ({
              ...prev,
              documentNumber: sanitized.slice(0, max),
            }));
          }}
          required
        />
        <div className="sm:col-span-2">
          <InputFloating
            id="guard_email"
            label="Email del Apoderado"
            type="email"
            value={guardianForm.email}
            onChange={(e) => setGuardianForm(prev => ({ ...prev, email: e.target.value }))}
            required
          />
        </div>
      </div>
    </div>
  );
};

export default StepGuardian;
