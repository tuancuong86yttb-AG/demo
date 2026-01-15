
import React from 'react';
import { ICD10 } from '../../types';
import Card, { CardContent, CardTitle } from '../ui/Card';

interface TopIcdTableProps {
  data: ICD10[];
}

const TopIcdTable: React.FC<TopIcdTableProps> = ({ data }) => {
  return (
    <Card>
      <CardTitle>Phân tích mô hình bệnh tật (Top 5 ICD-10)</CardTitle>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">Mã ICD</th>
                <th scope="col" className="px-6 py-3">Mô tả</th>
                <th scope="col" className="px-6 py-3 text-right">Số ca</th>
                <th scope="col" className="px-6 py-3 text-right">Ngày ĐT</th>
                <th scope="col" className="px-6 py-3 text-right">Doanh thu (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.code} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-primary">{item.code}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{item.description}</td>
                  <td className="px-6 py-4 text-right">{item.cases.toLocaleString('vi-VN')}</td>
                  <td className="px-6 py-4 text-right">{item.treatmentDays.toLocaleString('vi-VN')}</td>
                  <td className="px-6 py-4 text-right">{item.revenue.toLocaleString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default TopIcdTable;
