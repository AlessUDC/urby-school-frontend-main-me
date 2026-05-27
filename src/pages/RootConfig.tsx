import React, { useState } from 'react';
import InputFloating from '../components/ui/InputFloating';
import SelectFloating from '../components/ui/SelectFloating';
import { useTenant } from '../context/TenantContext';

const RootConfig: React.FC = () => {
  const { tenantInfo: savedTenantInfo, updateTenantInfo } = useTenant();
  // Tenant Form State
  const [tenantInfo, setTenantInfo] = useState(savedTenantInfo);

  const [isSaving, setIsSaving] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const totalWeights =
    (tenantInfo.gradeWeights?.tareas ?? 20) +
    (tenantInfo.gradeWeights?.practicas ?? 20) +
    (tenantInfo.gradeWeights?.examenMensual ?? 30) +
    (tenantInfo.gradeWeights?.examenBimestral ?? 30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // Simulate saving settings to the database/subdomain
    setTimeout(() => {
      updateTenantInfo(tenantInfo);
      setIsSaving(false);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 4000);
    }, 1500);
  };


  return (
    <div className="space-y-6 animate-in fade-in duration-300 relative">
      
      {/* SUCCESS TOAST */}
      {showSuccessToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 border border-emerald-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center space-x-3 animate-in slide-in-from-right duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 20.062 3.745 3.745 0 016.704 19a3.745 3.745 0 01-1.043-3.296 3.745 3.745 0 01-3.068-1.593 3.746 3.746 0 010-6.156 3.745 3.745 0 011.043-3.296 3.745 3.745 0 013.296-1.043A3.745 3.745 0 0112 3.938a3.745 3.745 0 013.296 1.043 3.745 3.745 0 013.296 3.068 3.745 3.745 0 011.043 3.296C20.37 9.61 21 10.732 21 12z" />
          </svg>
          <div>
            <p className="font-bold text-sm">¡Configuración SaaS Aplicada!</p>
            <p className="text-xs opacity-90 mt-0.5">El subdominio <strong>{tenantInfo.subdomain}.aula-virtual.pro</strong> se ha reconfigurado correctamente.</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-brand-gray-border pb-5">
        <div>
          <h2 className="text-2xl font-bold text-brand-gray-dark flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7 mr-2 text-brand-blue">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.003 9.003 0 0 1 8.716 6.747M12 3a9.003 9.003 0 0 0-8.716 6.747M21 9h-3.75M20.25 12h-2.25m1.5 3H16.5m-12.75-6h3.75m-3 3h2.25m-1.5 3H7.5" />
            </svg>
            Consola Root - Configuración del Tenant SaaS
          </h2>
          <p className="text-brand-gray-light text-sm mt-1">Habilita subdominios, limita matrículas y configura la infraestructura para cada cliente SaaS.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Subdomain Settings & Subscription Panel */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Tenant Settings Card */}
          <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm p-6 space-y-4">
            <h3 className="text-base font-bold text-brand-gray-dark border-b border-brand-gray-border pb-2">1. Ajustes del Subdominio (Tenant)</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputFloating
                id="school_name"
                label="Nombre de la Institución (Tenant)"
                value={tenantInfo.schoolName}
                onChange={(e) => setTenantInfo({ ...tenantInfo, schoolName: e.target.value })}
                required
              />
              
              <div className="relative w-full">
                <InputFloating
                  id="subdomain"
                  label="Prefijo de Subdominio"
                  value={tenantInfo.subdomain}
                  onChange={(e) => setTenantInfo({ ...tenantInfo, subdomain: e.target.value })}
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-gray-light pointer-events-none">
                  .aula-virtual.pro
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SelectFloating
                id="tenant_plan"
                label="Plan Contratado"
                value={tenantInfo.plan}
                onChange={(e) => setTenantInfo({ ...tenantInfo, plan: e.target.value })}
              >
                <option value="Basic">Plan Básico (Hasta 100 alumnos)</option>
                <option value="Pro">Plan Pro (Hasta 500 alumnos)</option>
                <option value="Enterprise">Plan Enterprise (Ilimitado)</option>
              </SelectFloating>

              <SelectFloating
                id="tenant_status"
                label="Estado de Licencia"
                value={tenantInfo.status}
                onChange={(e) => setTenantInfo({ ...tenantInfo, status: e.target.value })}
              >
                <option value="Activo">Activo</option>
                <option value="Prueba">Modo Demo / Prueba</option>
                <option value="Inactivo">Vencido / Suspendido</option>
              </SelectFloating>

              <InputFloating
                id="max_students"
                label="Límite Alumnos"
                type="number"
                value={tenantInfo.maxStudents}
                onChange={(e) => setTenantInfo({ ...tenantInfo, maxStudents: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-brand-gray-border/40 pt-4">
              <SelectFloating
                id="period_type"
                label="Esquema de Periodos Académicos"
                value={tenantInfo.periodType}
                onChange={(e) => setTenantInfo({ ...tenantInfo, periodType: e.target.value as 'bimestre' | 'trimestre' })}
              >
                <option value="bimestre">Bimestral (4 Bimestres al año)</option>
                <option value="trimestre">Trimestral (3 Trimestres al año)</option>
              </SelectFloating>
            </div>

            {/* Pesos por Criterios de Evaluación */}
            <div className="border-t border-brand-gray-border/40 pt-4 space-y-4">
              <div>
                <h4 className="text-sm font-bold text-brand-gray-dark">Pesos de Calificación por Periodo</h4>
                <p className="text-xs text-brand-gray-light mt-0.5">
                  Especifica el peso de cada criterio de evaluación. La suma de los cuatro debe ser exactamente 100%.
                </p>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <InputFloating
                  id="weight_tareas"
                  label="Tareas"
                  type="number"
                  min={0}
                  max={100}
                  value={tenantInfo.gradeWeights?.tareas ?? 20}
                  onChange={(e) => setTenantInfo({
                    ...tenantInfo,
                    gradeWeights: {
                      ...(tenantInfo.gradeWeights || { tareas: 20, practicas: 20, examenMensual: 30, examenBimestral: 30 }),
                      tareas: parseInt(e.target.value) || 0
                    }
                  })}
                  required
                />
                
                <InputFloating
                  id="weight_practicas"
                  label="Prácticas"
                  type="number"
                  min={0}
                  max={100}
                  value={tenantInfo.gradeWeights?.practicas ?? 20}
                  onChange={(e) => setTenantInfo({
                    ...tenantInfo,
                    gradeWeights: {
                      ...(tenantInfo.gradeWeights || { tareas: 20, practicas: 20, examenMensual: 30, examenBimestral: 30 }),
                      practicas: parseInt(e.target.value) || 0
                    }
                  })}
                  required
                />
                
                <InputFloating
                  id="weight_mensual"
                  label="Examen Mensual"
                  type="number"
                  min={0}
                  max={100}
                  value={tenantInfo.gradeWeights?.examenMensual ?? 30}
                  onChange={(e) => setTenantInfo({
                    ...tenantInfo,
                    gradeWeights: {
                      ...(tenantInfo.gradeWeights || { tareas: 20, practicas: 20, examenMensual: 30, examenBimestral: 30 }),
                      examenMensual: parseInt(e.target.value) || 0
                    }
                  })}
                  required
                />
                
                <InputFloating
                  id="weight_bimestral"
                  label={tenantInfo.periodType === 'trimestre' ? 'Examen Trimestral' : 'Examen Bimestral'}
                  type="number"
                  min={0}
                  max={100}
                  value={tenantInfo.gradeWeights?.examenBimestral ?? 30}
                  onChange={(e) => setTenantInfo({
                    ...tenantInfo,
                    gradeWeights: {
                      ...(tenantInfo.gradeWeights || { tareas: 20, practicas: 20, examenMensual: 30, examenBimestral: 30 }),
                      examenBimestral: parseInt(e.target.value) || 0
                    }
                  })}
                  required
                />
              </div>
              
              {/* Validation Message */}
              {totalWeights !== 100 && (
                <p className="text-xs font-semibold text-red-500 flex items-center gap-1 bg-red-500/5 p-2 rounded border border-red-500/10">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-red-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  La suma actual de los pesos es de {totalWeights}%. Debe sumar exactamente 100% para poder guardar.
                </p>
              )}
            </div>
          </div>


          {/* Database Credentials & Connection Strings */}
          <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm p-6 space-y-4">
            <h3 className="text-base font-bold text-brand-gray-dark border-b border-brand-gray-border pb-2">2. Infraestructura de Conexión (Bases de Datos & APIs)</h3>
            
            <div className="space-y-4">
              <InputFloating
                id="db_connection"
                label="URI de Conexión de Base de Datos Principal (PostgreSQL)"
                value={tenantInfo.dbUrl}
                onChange={(e) => setTenantInfo({ ...tenantInfo, dbUrl: e.target.value })}
                required
              />

              <InputFloating
                id="api_connection"
                label="Prefix Endpoint de API Gateway"
                value={tenantInfo.apiUrl}
                onChange={(e) => setTenantInfo({ ...tenantInfo, apiUrl: e.target.value })}
                required
              />

              <InputFloating
                id="api_key"
                label="Clave secreta del Tenant (API Secret Key)"
                type="password"
                value={tenantInfo.apiKey}
                onChange={(e) => setTenantInfo({ ...tenantInfo, apiKey: e.target.value })}
                required
              />
            </div>
          </div>

        </div>

        {/* Right Column: Usage Counters and Tenant Branding Preview */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Usage Metrics Cards */}
          <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm p-6 space-y-4">
            <h3 className="text-base font-bold text-brand-gray-dark border-b border-brand-gray-border pb-2">Métricas de Consumo</h3>
            
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex justify-between font-medium text-brand-gray-dark mb-1">
                  <span>Alumnos Matriculados</span>
                  <span>52 / {tenantInfo.maxStudents}</span>
                </div>
                <div className="w-full bg-brand-gray-bg h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-brand-blue h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (52 / parseFloat(tenantInfo.maxStudents || '500')) * 100)}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-medium text-brand-gray-dark mb-1">
                  <span>Espacio de Almacenamiento</span>
                  <span>1.2 GB / 50 GB</span>
                </div>
                <div className="w-full bg-brand-gray-bg h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: '2.4%' }}></div>
                </div>
              </div>

              <div className="border-t border-brand-gray-border pt-3 space-y-2 text-xs text-brand-gray-light">
                <p><strong>Clúster asignado:</strong> node-aws-us-east-1a</p>
                <p><strong>Última copia de seguridad:</strong> Hoy 03:00 AM (Automática)</p>
              </div>
            </div>
          </div>

          {/* SaaS Branding Preview */}
          <div className="bg-surface border border-brand-gray-border rounded-lg shadow-sm p-6 space-y-4">
            <h3 className="text-base font-bold text-brand-gray-dark border-b border-brand-gray-border pb-2">Logotipo en Subdominio</h3>
            
            <div className="flex items-center space-x-4">
              <img
                src={tenantInfo.logoUrl}
                alt="Logo preview"
                className="w-16 h-16 rounded border border-brand-gray-border object-cover"
              />
              <div className="space-y-1">
                <p className="text-xs font-bold text-brand-gray-dark">Subir nuevo logo</p>
                <p className="text-[10px] text-brand-gray-light">Formatos PNG o JPG recomendados.</p>
                <input
                  type="text"
                  placeholder="URL de imagen..."
                  value={tenantInfo.logoUrl}
                  onChange={(e) => setTenantInfo({ ...tenantInfo, logoUrl: e.target.value })}
                  className="w-full text-[10px] bg-surface border border-brand-gray-border rounded p-1 text-brand-gray-dark focus:ring-1 focus:ring-brand-blue outline-none"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <button
            type="submit"
            disabled={isSaving || totalWeights !== 100}
            className={`w-full bg-brand-blue hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded shadow-md transition-colors text-sm flex items-center justify-center ${
              isSaving || totalWeights !== 100 ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSaving ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Aplicando Cambios...
              </>
            ) : (
              'Guardar Configuración SaaS'
            )}
          </button>

        </div>

      </form>

    </div>
  );
};

export default RootConfig;
