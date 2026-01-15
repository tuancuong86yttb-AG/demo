
import React from 'react';
import { TopService } from '../../types';
import Card, { CardContent, CardTitle } from '../ui/Card';
import { Stethoscope, Pill, Bandage } from 'lucide-react';

interface TopServicesTableProps {
  data: TopService[];
}

const TypeIcon = ({ type }: { type: TopService['type'] }) => {
  switch (type) {
    case 'service': return <Stethoscope className="w-5 h-5 text-blue-500" />;
    case 'drug': return <Pill className="w-5 h-5 text-red-500" />;
    case 'supply': return <Bandage className="w-5 h-5 text-green-500" />;
    default: return null;
  }
};
const TypeLabel = ({ type }: { type: TopService['type'] }) => {
    switch (type) {
      case 'service': return <span className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">Dịch vụ</span>;
      case 'drug': return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">Thuốc</span>;
      case 'supply': return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Vật tư</span>;
      default: return null;
    }
  };

const TopServicesTable: React.FC<TopServicesTableProps> = ({ data }) => {
  return (
    <Card>
      <CardTitle>Top Dịch vụ Kỹ thuật, Thuốc & Vật tư</CardTitle>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">Tên</th>
                <th scope="col" className="px-6 py-3 text-center">Loại</th>
                <th scope="col" className="px-6 py-3 text-right">Số lượt</th>
                <th scope="col" className="px-6 py-3 text-right">Doanh thu (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900 flex items-center space-x-2">
                        <TypeIcon type={item.type}/>
                        <span>{item.name}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                        <TypeLabel type={item.type}/>
                    </td>
                    <td className="px-6 py-4 text-right">{item.count.toLocaleString('vi-VN')}</td>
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

export default TopServicesTable;
