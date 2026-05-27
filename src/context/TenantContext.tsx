import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface TenantConfig {
  schoolName: string;
  subdomain: string;
  plan: string;
  status: string;
  maxStudents: string;
  dbUrl: string;
  apiUrl: string;
  apiKey: string;
  logoUrl: string;
  periodType: 'bimestre' | 'trimestre';
  gradeWeights: {
    tareas: number;
    practicas: number;
    examenMensual: number;
    examenBimestral: number;
  };
}

const DEFAULT_TENANT_CONFIG: TenantConfig = {
  schoolName: 'I.E.P. Urby College',
  subdomain: 'urby-college',
  plan: 'Pro',
  status: 'Activo',
  maxStudents: '500',
  dbUrl: 'postgresql://urby_admin:••••••••••••@db-node1.aula-virtual.pro:5432/urby_college_prod',
  apiUrl: 'https://api.aula-virtual.pro/v1/urby-college',
  apiKey: 'avp_live_83921048291048a9f939281a',
  logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  periodType: 'bimestre',
  gradeWeights: {
    tareas: 20,
    practicas: 20,
    examenMensual: 30,
    examenBimestral: 30,
  },
};

interface TenantContextType {
  tenantInfo: TenantConfig;
  updateTenantInfo: (updates: Partial<TenantConfig>) => void;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tenantInfo, setTenantInfo] = useState<TenantConfig>(() => {
    const saved = localStorage.getItem('avp_tenant_config');
    if (saved) {
      try {
        return { ...DEFAULT_TENANT_CONFIG, ...JSON.parse(saved) };
      } catch (e) {
        return DEFAULT_TENANT_CONFIG;
      }
    }
    return DEFAULT_TENANT_CONFIG;
  });

  const updateTenantInfo = (updates: Partial<TenantConfig>) => {
    setTenantInfo((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem('avp_tenant_config', JSON.stringify(next));
      return next;
    });
  };

  return (
    <TenantContext.Provider value={{ tenantInfo, updateTenantInfo }}>
      {children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
};
