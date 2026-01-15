import React, { useState, useMemo, useEffect } from 'react';
import Card, { CardContent, CardTitle } from '../components/ui/Card';
import { DEPARTMENTS, ALL_KPIS, DEPARTMENT_KPI_MAP, KPI_CATEGORIES, KpiDefinition } from '../constants';
import { kpiPlanData } from '../services/mockData';
import { ChevronDown, ChevronUp } from 'lucide-react';

// Helper function to format numbers with commas for thousands separation
const formatNumberWithCommas = (value: string | number): string => {
  if (value === null || value === undefined || value === '') return '';
  const stringValue = String(value);
  const parts = stringValue.split('.');
  // Add commas to the integer part
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
};

// Helper function to remove formatting and get a clean number string
const parseFormattedNumber = (value: string): string => {
  if (typeof value !== 'string') return '';
  return value.replace(/,/g, '');
};


const InputFormPage: React.FC = () => {
    const [selectedDept, setSelectedDept] = useState('all');
    const [formValues, setFormValues] = useState<Record<string, string>>({});
    const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() => {
        return Object.keys(KPI_CATEGORIES).reduce((acc, key) => {
            acc[key] = true; // Default all categories to be open
            return acc;
        }, {} as Record<string, boolean>);
    });

    const toggleCategory = (category: string) => {
        setOpenCategories(prev => ({...prev, [category]: !prev[category]}));
    }

    const { groupedKpis, currentDeptName } = useMemo(() => {
        const kpiIds = DEPARTMENT_KPI_MAP[selectedDept] || [];
        const kpisToRender = ALL_KPIS.filter(kpi => kpiIds.includes(kpi.id));

        const grouped = kpisToRender.reduce((acc, kpi) => {
            const categoryKey = kpi.category;
            if (!acc[categoryKey]) {
                acc[categoryKey] = [];
            }
            acc[categoryKey].push(kpi);
            return acc;
        }, {} as Record<string, KpiDefinition[]>);
        
        const dept = DEPARTMENTS.find(d => d.id === selectedDept);
        const name = selectedDept === 'all' ? 'Toàn Trung tâm Y tế' : dept?.name;

        return { groupedKpis: grouped, currentDeptName: name };
    }, [selectedDept]);
    
    useEffect(() => {
        const kpiIds = DEPARTMENT_KPI_MAP[selectedDept] || [];
        const initialValues: Record<string, string> = {};
        for (const id of kpiIds) {
            if (kpiPlanData[id] !== undefined) {
                initialValues[id] = formatNumberWithCommas(kpiPlanData[id]);
            } else {
                initialValues[id] = ''; // Clear value if no plan data exists
            }
        }
        setFormValues(initialValues);
    }, [selectedDept]);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = event.target;
        const parsedValue = parseFormattedNumber(value);

        // Allow only digits and an optional single decimal point
        if (/^\d*\.?\d*$/.test(parsedValue) || parsedValue === '') {
            // Set the formatted value back to the state to be displayed in the input
            setFormValues(prev => ({ ...prev, [id]: formatNumberWithCommas(parsedValue) }));
        }
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const submissionValues: Record<string, number> = {};
        Object.keys(formValues).forEach(key => {
            submissionValues[key] = parseFloat(parseFormattedNumber(formValues[key])) || 0;
        });
        // Here you would typically handle form data submission using `submissionValues`
        alert('Đã ghi nhận hành động! Chức năng lưu chỉ tiêu đang được phát triển.');
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-text-primary">Nhập liệu chỉ tiêu kế hoạch năm 2026</h1>
            
            <Card>
                <CardContent>
                    <div>
                        <label htmlFor="department" className="block mb-2 text-sm font-medium text-gray-900">Chọn đơn vị để nhập chỉ tiêu</label>
                        <select 
                            id="department" 
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5"
                        >
                            <option value="all">Toàn Trung tâm Y tế</option>
                            {DEPARTMENTS.map(dept => (
                                <option key={dept.id} value={dept.id}>{dept.name}</option>
                            ))}
                        </select>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardTitle>Nhập chỉ tiêu cho: <span className="text-primary">{currentDeptName}</span></CardTitle>
                <CardContent>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {Object.keys(groupedKpis).map(categoryKey => {
                            const kpis = groupedKpis[categoryKey];
                            return (
                             <div key={categoryKey} className="border rounded-lg p-4">
                                <div 
                                    className="flex justify-between items-center cursor-pointer"
                                    onClick={() => toggleCategory(categoryKey)}
                                    aria-expanded={openCategories[categoryKey]}
                                >
                                    <h4 className="text-lg font-semibold text-primary">{KPI_CATEGORIES[categoryKey as keyof typeof KPI_CATEGORIES]}</h4>
                                    {openCategories[categoryKey] ? <ChevronUp className="text-primary"/> : <ChevronDown className="text-primary"/>}
                                </div>
                                {openCategories[categoryKey] && (
                                    <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                        {kpis.map(kpi => (
                                            <div key={kpi.id}>
                                                <label htmlFor={kpi.id} className="block mb-1 text-sm font-medium text-gray-700">{kpi.name} ({kpi.unit})</label>
                                                <input 
                                                    type="text"
                                                    inputMode="decimal"
                                                    autoComplete="off"
                                                    id={kpi.id} 
                                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5" 
                                                    placeholder={`Nhập kế hoạch năm`}
                                                    value={formValues[kpi.id] || ''}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                             </div>
                            );
                        })}

                        <div className="flex justify-end pt-4">
                            <button type="submit" className="text-white bg-primary hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm w-full sm:w-auto px-8 py-2.5 text-center">
                                Lưu chỉ tiêu
                            </button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default InputFormPage;