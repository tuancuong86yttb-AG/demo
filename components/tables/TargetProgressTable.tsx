
import React from 'react';
import { KPI } from '../../types';
import Card, { CardContent, CardTitle } from '../ui/Card';

interface TargetProgressTableProps {
  title: string;
  kpis: KPI[];
  onRowClick?: (departmentId: string) => void;
  isDepartmentView?: boolean;
}

const getStatusColor = (percentage: number): string => {
  if (percentage >= 100) return 'bg-green-100 text-green-800';
  if (percentage >= 85) return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
};

const getProgressBarColor = (percentage: number): string => {
  if (percentage >= 100) return 'bg-green-500';
  if (percentage >= 85) return 'bg-yellow-500';
  return 'bg-red-500';
};

const formatValue = (value: number, unit: string) => {
    if (unit === 'đồng') {
        return `${(value / 1_000_000_000).toFixed(2)} tỷ`;
    }
    return value.toLocaleString('vi-VN');
}

const TargetProgressTable: React.FC<TargetProgressTableProps> = ({ title, kpis, onRowClick, isDepartmentView = false }) => {
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">{isDepartmentView ? 'Chỉ tiêu' : 'Khoa/Phòng'}</th>
                <th scope="col" className="px-6 py-3 text-right">Kế hoạch</th>
                <th scope="col" className="px-6 py-3 text-right">Thực hiện</th>
                <th scope="col" className="px-6 py-3 text-center">% Hoàn thành</th>
                <th scope="col" className="px-6 py-3 w-1/4">Tiến độ</th>
                <th scope="col" className="px-6 py-3 text-right">Dự báo</th>
              </tr>
            </thead>
            <tbody>
              {kpis.map((item, index) => {
                const percentage = item.plan > 0 ? (item.actual / item.plan) * 100 : 100;
                const forecast = item.plan > 0 ? (item.actual / 8) * 12 : item.actual; // Simple forecast assuming 8 months passed

                return (
                  <tr 
                    key={isDepartmentView ? item.id : (item as any).id || index} 
                    className={`bg-white border-b hover:bg-gray-50 ${onRowClick ? 'cursor-pointer' : ''}`}
                    onClick={() => onRowClick && onRowClick((item as any).id)}
                    >
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      {item.name}
                    </th>
                    <td className="px-6 py-4 text-right">
                        {formatValue(item.plan, item.unit)}
                        {isDepartmentView && item.unit !== 'đồng' ? ` ${item.unit}` : ''}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-primary">{formatValue(item.actual, item.unit)}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 font-semibold text-xs rounded-full ${getStatusColor(percentage)}`}>
                        {percentage.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className={`h-2.5 rounded-full ${getProgressBarColor(percentage)}`}
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">{formatValue(forecast, item.unit)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default TargetProgressTable;
