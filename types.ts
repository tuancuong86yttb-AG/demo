
export enum Page {
  DASHBOARD = 'DASHBOARD',
  INPUT_FORM = 'INPUT_FORM',
  DEPARTMENT_DETAIL = 'DEPARTMENT_DETAIL',
  SETTINGS = 'SETTINGS',
}

export interface KPI {
  id: string;
  name: string;
  unit: string;
  plan: number;
  actual: number;
}

export interface Department {
  id: string;
  name: string;
  kpis: KPI[];
}

export interface Doctor {
  id: string;
  name: string;
  departmentId: string;
  revenue: number;
  servicesOrdered: number;
}

export interface ICD10 {
  code: string;
  description: string;
  cases: number;
  treatmentDays: number;
  revenue: number;
}

export interface TopService {
  id: string;
  name: string;
  count: number;
  revenue: number;
  type: 'service' | 'drug' | 'supply';
}

export interface AppData {
  departments: Department[];
  doctors: Doctor[];
  icd10: ICD10[];
  topServices: TopService[];
  overallKpis: KPI[];
}