
import React, { useEffect, useState } from 'react';
import { getDepartmentData } from '../services/mockData';
import { Department } from '../types';
import KpiSummary from '../components/dashboard/KpiSummary';
import TargetProgressTable from '../components/tables/TargetProgressTable';
import { ALL_KPIS, KPI_CATEGORIES } from '../constants';
import Card, { CardTitle } from '../components/ui/Card';

interface DepartmentDetailPageProps {
  departmentId: string;
}

const DepartmentDetailPage: React.FC<DepartmentDetailPageProps> = ({ departmentId }) => {
  const [department, setDepartment] = useState<Department | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const result = await getDepartmentData(departmentId);
      if (result) {
        setDepartment(result);
      }
      setLoading(false);
    };
    fetchData();
  }, [departmentId]);

  if (loading || !department) {
    return (
        <div className="flex items-center justify-center h-full">
            <div className="text-primary font-semibold text-xl">Đang tải dữ liệu khoa...</div>
        </div>
    );
  }

  const kpiDefinitions = new Map(ALL_KPIS.map(kpi => [kpi.id, kpi]));
  const groupedKpis = department.kpis.reduce((acc, kpi) => {
    const category = kpiDefinitions.get(kpi.id)?.category || 'CHUYEN_MON';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(kpi);
    return acc;
  }, {} as Record<string, typeof department.kpis>);


  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-text-primary">Chi tiết: {department.name}</h1>
      
      {Object.entries(groupedKpis).map(([category, kpis]) => (
         <TargetProgressTable 
            key={category}
            title={KPI_CATEGORIES[category as keyof typeof KPI_CATEGORIES]} 
            kpis={kpis} 
            isDepartmentView={true} 
          />
      ))}
    </div>
  );
};

export default DepartmentDetailPage;
