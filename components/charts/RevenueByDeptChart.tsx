
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Department } from '../../types';
import Card, { CardContent, CardTitle } from '../ui/Card';

interface RevenueByDeptChartProps {
  departments: Department[];
}

const RevenueByDeptChart: React.FC<RevenueByDeptChartProps> = ({ departments }) => {
  const chartData = departments.map(dept => {
    // Find the revenue KPI dynamically by its unit, as IDs are now specific per department
    const revenueKpi = dept.kpis.find(kpi => kpi.unit === 'đồng');
    return {
      name: dept.name.replace('Khoa ', ''),
      'Kế hoạch': revenueKpi ? revenueKpi.plan / 1000000 : 0,
      'Thực hiện': revenueKpi ? revenueKpi.actual / 1000000 : 0,
    };
  });

  const formatYAxis = (value: number) => {
    return `${value / 1000} tỷ`;
  }
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-2 bg-white border rounded shadow-lg">
          <p className="font-bold">{`Khoa ${label}`}</p>
          <p className="text-blue-500">{`Kế hoạch: ${(payload[0].value * 1000000).toLocaleString('vi-VN')} VNĐ`}</p>
          <p className="text-green-500">{`Thực hiện: ${(payload[1].value * 1000000).toLocaleString('vi-VN')} VNĐ`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardTitle>Doanh thu theo Khoa/Phòng (đơn vị: triệu VNĐ)</CardTitle>
      <CardContent className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 20, left: 30, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} interval={0} fontSize={12} />
            <YAxis tickFormatter={(tick) => `${tick.toLocaleString('vi-VN')}`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="Kế hoạch" fill="#8884d8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Thực hiện" fill="#82ca9d" radius={[4, 4, 0, 0]}/>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RevenueByDeptChart;
