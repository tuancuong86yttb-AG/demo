
import React from 'react';
import GoogleSheetConnect from '../components/settings/GoogleSheetConnect';

const SettingsPage: React.FC = () => {
    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-text-primary">Cài đặt & Kết nối Dữ liệu</h1>
            <p className="text-text-secondary">
                Quản lý các kết nối dữ liệu và các thiết lập khác cho ứng dụng dashboard.
            </p>
            <GoogleSheetConnect />
        </div>
    );
};

export default SettingsPage;
