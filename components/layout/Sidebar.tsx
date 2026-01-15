
import React from 'react';
import { Page } from '../../types';
import { Home, Edit, BarChart2, Settings } from 'lucide-react';

interface SidebarProps {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, navigateTo }) => {
  const navItems = [
    { page: Page.DASHBOARD, label: 'Tổng quan', icon: Home },
    { page: Page.INPUT_FORM, label: 'Nhập chỉ tiêu', icon: Edit },
    { page: Page.SETTINGS, label: 'Cài đặt', icon: Settings },
  ];

  return (
    <div className="w-20 lg:w-64 bg-primary text-white flex flex-col transition-all duration-300">
      <div className="flex items-center justify-center lg:justify-start lg:pl-6 h-20 border-b border-green-700">
        <BarChart2 className="h-8 w-8 text-white" />
        <h1 className="hidden lg:block ml-3 text-xl font-bold">Dashboard TTYT</h1>
      </div>
      <nav className="flex-1 px-2 lg:px-4 py-4 space-y-2">
        {navItems.map((item) => {
          const isActive = currentPage === item.page;
          return (
            <a
              key={item.page}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(item.page);
              }}
              className={`flex items-center justify-center lg:justify-start p-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-accent text-white'
                  : 'text-green-100 hover:bg-green-600 hover:text-white'
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="hidden lg:block ml-4 font-medium">{item.label}</span>
            </a>
          );
        })}
      </nav>
      <div className="p-4 border-t border-green-700">
        <div className="hidden lg:block text-center text-sm text-green-200">
            <p>© 2024 TTYT Tịnh Biên</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;