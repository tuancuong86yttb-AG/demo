
import React, { useState, useEffect } from 'react';
import Card, { CardContent, CardTitle } from '../ui/Card';
import { Link, Loader2, CheckCircle, XCircle, LogOut } from 'lucide-react';

const GoogleSheetConnect: React.FC = () => {
    const [sheetUrl, setSheetUrl] = useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Load connection status from localStorage on initial render
    useEffect(() => {
        const storedUrl = localStorage.getItem('googleSheetUrl');
        const storedStatus = localStorage.getItem('googleSheetConnected') === 'true';

        if (storedUrl && storedStatus) {
            setSheetUrl(storedUrl);
            setIsConnected(true);
        }
    }, []);

    const handleConnect = () => {
        setError(null);
        if (!sheetUrl || !sheetUrl.includes('docs.google.com/spreadsheets')) {
            setError('Vui lòng nhập một URL Google Sheet hợp lệ.');
            return;
        }

        setIsLoading(true);
        // Simulate API call to connect and validate the sheet
        setTimeout(() => {
            setIsLoading(false);
            setIsConnected(true);
            localStorage.setItem('googleSheetUrl', sheetUrl);
            localStorage.setItem('googleSheetConnected', 'true');
            // In a real app, you would now trigger a data re-fetch
        }, 1500);
    };

    const handleDisconnect = () => {
        setIsConnected(false);
        setSheetUrl('');
        localStorage.removeItem('googleSheetUrl');
        localStorage.removeItem('googleSheetConnected');
    };

    return (
        <Card>
            <CardTitle>Kết nối Dữ liệu Google Sheet</CardTitle>
            <CardContent>
                <p className="text-text-secondary mb-4">
                    Kết nối với Google Sheet để tự động đồng bộ và cập nhật dữ liệu thực tế vào dashboard.
                    Điều này sẽ thay thế dữ liệu giả lập hiện tại.
                </p>

                {isConnected ? (
                    <div className="space-y-4">
                         <div className="flex items-center p-4 bg-green-50 text-green-800 rounded-lg">
                            <CheckCircle className="w-6 h-6 mr-3 shrink-0" />
                            <div>
                                <p className="font-semibold">Đã kết nối thành công!</p>
                                <a href={sheetUrl} target="_blank" rel="noopener noreferrer" className="text-sm underline break-all">{sheetUrl}</a>
                            </div>
                        </div>
                        <button
                            onClick={handleDisconnect}
                            className="w-full sm:w-auto flex items-center justify-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
                        >
                           <LogOut className="w-4 h-4 mr-2"/>
                            Ngắt kết nối
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="sheet-url" className="block mb-2 text-sm font-medium text-gray-900">
                                URL của Google Sheet
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <Link className="w-5 h-5 text-gray-500" />
                                </div>
                                <input
                                    type="url"
                                    id="sheet-url"
                                    value={sheetUrl}
                                    onChange={(e) => setSheetUrl(e.target.value)}
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-10 p-2.5"
                                    placeholder="https://docs.google.com/spreadsheets/d/..."
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        {error && (
                             <div className="flex items-center text-sm text-red-600">
                                <XCircle className="w-4 h-4 mr-2" />
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleConnect}
                            disabled={isLoading}
                            className="w-full sm:w-auto flex items-center justify-center px-6 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    Đang kết nối...
                                </>
                            ) : 'Kết nối'}
                        </button>
                    </div>
                )}
                 <div className="mt-6 p-4 bg-yellow-50 text-yellow-800 rounded-lg text-sm">
                    <strong>Lưu ý:</strong> Chức năng này hiện chỉ mô phỏng giao diện kết nối. Trong một ứng dụng thực tế, việc tích hợp sẽ yêu cầu xác thực Google và xử lý dữ liệu từ API Google Sheets để thay thế dữ liệu mẫu.
                </div>
            </CardContent>
        </Card>
    );
};

export default GoogleSheetConnect;
