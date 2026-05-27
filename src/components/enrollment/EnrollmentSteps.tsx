import React from 'react';

interface EnrollmentStepsProps {
  step: number;
}

const EnrollmentSteps: React.FC<EnrollmentStepsProps> = ({ step }) => {
  return (
    <div className="bg-surface border border-brand-gray-border rounded-xl p-4 sm:p-5 shadow-sm">
      {/* Mobile View: Sleek compact header + progress bar */}
      <div className="block sm:hidden space-y-2">
        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-brand-gray-light">
          <span>Paso {step} de 5</span>
          <span className="text-module-matricula">
            {step === 1 && 'Estudiante'}
            {step === 2 && 'Académico'}
            {step === 3 && 'Apoderado'}
            {step === 4 && 'Pago'}
            {step === 5 && 'Confirmación'}
          </span>
        </div>
        <div className="w-full bg-brand-gray-bg h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-module-matricula h-full transition-all duration-500 rounded-full"
            style={{ width: `${(step / 5) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Desktop/Tablet View: Premium Segmented Steps with Icons */}
      <div className="hidden sm:grid grid-cols-5 gap-3">
        {[
          {
            num: 1,
            label: 'Estudiante',
            desc: 'Identificación',
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            )
          },
          {
            num: 2,
            label: 'Académico',
            desc: 'Grado y Sección',
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A57.419 57.419 0 0 0 12 11.25c2.207 0 4.359.122 6.475.36V15M6.75 15a.75.75 0 0 0 1.5 0M18 15a.75.75 0 0 0 1.5 0m-1.5 0v-3.675A57.419 57.419 0 0 1 12 11.25" />
              </svg>
            )
          },
          {
            num: 3,
            label: 'Apoderado',
            desc: 'Contacto Legal',
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
              </svg>
            )
          },
          {
            num: 4,
            label: 'Pago',
            desc: 'Transacción',
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 21Z" />
              </svg>
            )
          },
          {
            num: 5,
            label: 'Confirmación',
            desc: 'Ficha Oficial',
            icon: (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
            )
          }
        ].map((s) => {
          const isActive = step === s.num;
          const isCompleted = step > s.num;

          return (
            <div
              key={s.num}
              className={`flex md:flex-col xl:flex-row md:text-center xl:text-left items-center xl:space-x-3 p-3 rounded-lg transition-all duration-300 border ${
                isActive
                  ? 'bg-module-matricula/10 border-module-matricula text-module-matricula shadow-sm ring-1 ring-module-matricula/20'
                  : isCompleted
                  ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-600'
                  : 'bg-brand-gray-bg/40 border-brand-gray-border/50 text-brand-gray-light'
              }`}
            >
              {/* Ícono */}
              <div className={`w-8 h-8 md:mb-1 xl:mb-0 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-all ${
                isActive
                  ? 'bg-module-matricula text-white shadow'
                  : isCompleted
                  ? 'bg-emerald-500 text-white'
                  : 'bg-brand-gray-bg border border-brand-gray-border text-brand-gray-light'
              }`}>
                {isCompleted ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  s.icon
                )}
              </div>

              {/* Contenedor abajo */}
              <div className="hidden md:block overflow-hidden ">
                {/* Título */}
                <p className={`text-xs font-bold leading-tight truncate ${isActive ? 'text-module-matricula' : isCompleted ? 'text-emerald-700 font-bold' : 'text-brand-gray-dark font-semibold'}`}>
                  {s.label}
                </p>
                {/* Descripción */}
                <p className="text-[10px] text-brand-gray-light leading-none mt-0.5 truncate">
                  {s.desc}
                </p>
              </div>
              <div className="block md:hidden overflow-hidden">
                <p className={`text-xs font-bold leading-tight truncate ${isActive ? 'text-module-matricula' : isCompleted ? 'text-emerald-700 font-bold' : 'text-brand-gray-dark font-semibold'}`}>
                  {s.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EnrollmentSteps;
