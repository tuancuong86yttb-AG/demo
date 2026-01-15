
import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import DashboardPage from './pages/DashboardPage';
import InputFormPage from './pages/InputFormPage';
import DepartmentDetailPage from './pages/DepartmentDetailPage';
import SettingsPage from './pages/SettingsPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setSelectedDepartment(null);
  };

  const navigateToDepartment = (departmentId: string) => {
    setSelectedDepartment(departmentId);
    setCurrentPage(Page.DEPARTMENT_DETAIL);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <DashboardPage navigateToDepartment={navigateToDepartment} />;
      case Page.INPUT_FORM:
        return <InputFormPage />;
      case Page.DEPARTMENT_DETAIL:
        return selectedDepartment ? <DepartmentDetailPage departmentId={selectedDepartment} /> : <DashboardPage navigateToDepartment={navigateToDepartment}/>;
      case Page.SETTINGS:
        return <SettingsPage />;
      default:
        return <DashboardPage navigateToDepartment={navigateToDepartment} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar currentPage={currentPage} navigateTo={navigateTo} />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;