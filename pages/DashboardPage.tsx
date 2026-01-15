
import React, { useEffect, useState } from 'react';
import GlobalFilters from '../components/dashboard/GlobalFilters';
import KpiSummary from '../components/dashboard/KpiSummary';
import RevenueByDeptChart from '../components/charts/RevenueByDeptChart';
import TargetProgressTable from '../components/tables/TargetProgressTable';
import TopIcdTable from '../components/tables/TopIcdTable';
import TopEarnersTable from '../components/tables/TopEarnersTable';
import TopServicesTable from '../components/tables/TopServicesTable';
import { getMockData } from '../services/mockData';
import { AppData, KPI } from '../types';
import { ALL_KPIS, KPI_CATEGORIES } from '../constants';

interface DashboardPageProps {
  navigateToDepartment: (departmentId: string) => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ navigateToDepartment }) => {
  const [data, setData] = useState<AppData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const result = await getMockData();
      setData(result);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading || !data) {
    return (
        <div className="flex items-center justify-center h-full">
            <div className="text-primary font-semibold text-xl">Đang tải dữ liệu...</div>
        </div>
    );
  }

  // Correctly extract the main revenue KPI for each department to show in the summary table
  const departmentKpis = data.departments.map(dept => {
    const revenueKpi = dept.kpis.find(kpi => kpi.unit === 'đồng');
    return { 
      id: dept.id, 
      name: dept.name, 
      plan: revenueKpi?.plan || 0, 
      actual: revenueKpi?.actual || 0, 
      unit: revenueKpi?.unit || 'đồng' 
    };
  });

  // Group overall KPIs by category to display in detailed tables
  const kpiDefinitions = new Map(ALL_KPIS.map(kpi => [kpi.id, kpi]));
  const groupedOverallKpis = data.overallKpis.reduce((acc, kpi) => {
    const category = kpiDefinitions.get(kpi.id)?.category || 'CHUYEN_MON';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(kpi);
    return acc;
  }, {} as Record<string, KPI[]>);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-text-primary">Dashboard Tổng quan</h1>
      <GlobalFilters />
      <KpiSummary kpis={data.overallKpis} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RevenueByDeptChart departments={data.departments} />
        <TopEarnersTable data={data.doctors} />
      </div>
      <TargetProgressTable title="Tiến độ Doanh thu theo Khoa/Phòng" kpis={departmentKpis} onRowClick={navigateToDepartment} />
      
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-text-primary">Chi tiết chỉ tiêu toàn Trung tâm</h2>
        {Object.entries(groupedOverallKpis).map(([category, kpis]) => (
            <TargetProgressTable 
                key={category}
                title={KPI_CATEGORIES[category as keyof typeof KPI_CATEGORIES]} 
                kpis={kpis} 
                isDepartmentView={true} 
            />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <TopIcdTable data={data.icd10} />
          <TopServicesTable data={data.topServices} />
      </div>
    </div>
  );
};

export default DashboardPage;
