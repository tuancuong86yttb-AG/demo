
import React, { useState } from 'react';
import { Filter, Calendar, Users, Briefcase, Stethoscope } from 'lucide-react';
import { DEPARTMENTS } from '../../constants';

const GlobalFilters: React.FC = () => {
  // State to manage visibility of custom date range picker
  const [showDateRange, setShowDateRange] = useState(false);

  // Handler for the time filter dropdown
  const handleTimeFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    if (event.target.value === 'custom') {
      setShowDateRange(true);
    } else {
      setShowDateRange(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {/* Time Filter */}
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-500" />
          <select 
            onChange={handleTimeFilterChange}
            className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary p-2.5"
          >
            <option value="this_month">Tháng này</option>
            <option value="this_quarter">Quý này</option>
            <option value="this_year">Năm nay</option>
            <option value="custom">Tùy chỉnh...</option>
          </select>
        </div>
        
        {/* Department Filter */}
        <div className="flex items-center space-x-2">
          <Briefcase className="w-5 h-5 text-gray-500" />
          <select className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary p-2.5">
            <option>Tất cả khoa/phòng</option>
            {DEPARTMENTS.map(dept => <option key={dept.id} value={dept.id}>{dept.name}</option>)}
          </select>
        </div>

        {/* Patient Type Filter */}
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-gray-500" />
          <select className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary p-2.5">
            <option>Tất cả đối tượng</option>
            <option>BHYT</option>
            <option>Viện phí</option>
            <option>Dịch vụ</option>
          </select>
        </div>
        
        {/* Service Group Filter */}
        <div className="flex items-center space-x-2">
           <Stethoscope className="w-5 h-5 text-gray-500" />
           <select className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary p-2.5">
            <option>Tất cả nhóm dịch vụ</option>
            <option>Khám bệnh</option>
            <option>Cận lâm sàng</option>
            <option>Thủ thuật - phẫu thuật</option>
            <option>Thuốc - vật tư</option>
          </select>
        </div>

        {/* Apply Button */}
        <button className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300 flex items-center justify-center space-x-2">
          <Filter className="w-5 h-5" />
          <span>Áp dụng</span>
        </button>
      </div>

      {/* Conditionally rendered date range picker */}
      {showDateRange && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mt-4 border-t pt-4">
          <div className="flex items-center space-x-2">
            <label htmlFor="start-date" className="text-sm font-medium text-gray-700 shrink-0">Từ ngày:</label>
            <input 
              type="date" 
              id="start-date" 
              className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary p-2.5"
            />
          </div>
          <div className="flex items-center space-x-2">
            <label htmlFor="end-date" className="text-sm font-medium text-gray-700 shrink-0">Đến ngày:</label>
            <input 
              type="date" 
              id="end-date" 
              className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary p-2.5"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalFilters;
