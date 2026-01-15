
import React from 'react';
import { Doctor } from '../../types';
import Card, { CardContent, CardTitle } from '../ui/Card';
import { DEPARTMENTS } from '../../constants';

interface TopEarnersTableProps {
  data: Doctor[];
}

const TopEarnersTable: React.FC<TopEarnersTableProps> = ({ data }) => {
    const getDepartmentName = (id: string) => DEPARTMENTS.find(d => d.id === id)?.name || 'N/A';

  return (
    <Card>
      <CardTitle>Xếp hạng cá nhân doanh thu cao nhất</CardTitle>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">Hạng</th>
                <th scope="col" className="px-6 py-3">Bác sĩ/Nhân viên</th>
                <th scope="col" className="px-6 py-3">Khoa</th>
                <th scope="col" className="px-6 py-3 text-right">Lượt chỉ định</th>
                <th scope="col" className="px-6 py-3 text-right">Doanh thu (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={item.id} className="bg-white border-b hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4 text-center font-bold">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${index < 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}>
                        {index + 1}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                  <td className="px-6 py-4">{getDepartmentName(item.departmentId)}</td>
                  <td className="px-6 py-4 text-right">{item.servicesOrdered.toLocaleString('vi-VN')}</td>
                  <td className="px-6 py-4 text-right font-semibold text-primary">{item.revenue.toLocaleString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default TopEarnersTable;
