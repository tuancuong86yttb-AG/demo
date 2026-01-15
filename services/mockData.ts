
import { AppData, Department, Doctor, ICD10, KPI, TopService } from '../types';
import { ALL_KPIS, DEPARTMENTS, DEPARTMENT_KPI_MAP, KpiDefinition } from '../constants';

const kpiDefinitionMap = new Map(ALL_KPIS.map(kpi => [kpi.id, kpi]));

// Official 2026 Plan Data from PDF
export const kpiPlanData: Record<string, number> = {
    // Phụ lục 1: TTYT
    'ttyt_giuong_kh': 160,
    'ttyt_giuong_tk': 175,
    'ttyt_cong_suat_giuong': 95,
    'ttyt_kham_chung': 136961,
    'ttyt_kham_sk': 2657,
    'ttyt_dieu_tri_ngoai_tru': 774,
    'ttyt_dieu_tri_noi_tru': 13906,
    'ttyt_tong_ngay_dtnt': 72311,
    'ttyt_ngay_dt_tb': 5.2,
    'ttyt_pt_loai_3': 403,
    'ttyt_thu_thuat': 40355,
    'ttyt_so_ca_sinh': 332,
    'ttyt_sanh_thuong': 266,
    'ttyt_sanh_mo': 66,
    'ttyt_xet_nghiem': 171780,
    'ttyt_x_quang': 37041,
    'ttyt_dientim': 18609,
    'ttyt_sieu_am': 22902,
    'ttyt_ns_tmh': 1834,
    'ttyt_ns_th': 734,
    'ttyt_doanh_thu': 54941062444,

    // Phụ lục 2: Khoa Khám bệnh
    'kb_doanh_thu_kh': 20606498593,
    'kb_tong_kham_ngoai_tru': 99728,
    'kb_kham_bhyt': 96678,
    'kb_kham_dv': 3049,
    'kb_kham_sk': 2657,
    'kb_tai_kham_hen': 79782,
    'kb_ty_le_bn_quay_lai': 80,
    'kb_xn': 85803,
    'kb_xq': 19890,
    'kb_sa': 11059,
    'kb_dt': 8950,
    'kb_ns_th': 416,
    'kb_ns_tmh': 1834,
    'kb_tt': 4976,

    // Phụ lục 3: Khoa Nội
    'noi_doanh_thu_kh': 8480403457,
    'noi_so_bn_dtnt': 4800,
    'noi_tong_ngay_dtnt': 21900,
    'noi_ngay_dt_tb': 4.56,
    'noi_giuong_kh': 50,
    'noi_cong_suat_giuong': 95,
    'noi_kham_khoa': 1772,
    'noi_xn': 20667,
    'noi_xq': 3843,
    'noi_sa': 3093,
    'noi_dt': 3656,
    'noi_ns_th': 108,
    'noi_tt': 5969,

    // Phụ lục 4: Khoa Ngoại
    'ngoai_doanh_thu_kh': 6236726840,
    'ngoai_so_bn_dtnt': 1779,
    'ngoai_tong_ngay_dtnt': 10152,
    'ngoai_ngay_dt_tb': 5.7,
    'ngoai_giuong_kh': 30,
    'ngoai_cong_suat_giuong': 90,
    'ngoai_kham_khoa': 11210,
    'ngoai_xn': 10351,
    'ngoai_xq': 4932,
    'ngoai_sa': 2057,
    'ngoai_dt': 714,
    'ngoai_tt': 1727,
    'ngoai_pt_tt': 403,

    // Phụ lục 5: Khoa Nhi
    'nhi_doanh_thu_kh': 4367344585,
    'nhi_so_bn_dtnt': 3125,
    'nhi_tong_ngay_dtnt': 16500,
    'nhi_ngay_dt_tb': 5.3,
    'nhi_giuong_kh': 40,
    'nhi_cong_suat_giuong': 95,
    'nhi_kham_khoa': 2000,
    'nhi_xn': 9180,
    'nhi_xq': 1161,
    'nhi_sa': 747,
    'nhi_dt': 13,
    'nhi_tt': 3592,

    // Phụ lục 6: Khoa Sản
    'san_doanh_thu_kh': 2884987882,
    'san_so_bn_dtnt': 799,
    'san_tong_ngay_dtnt': 5009,
    'san_ngay_dt_tb': 6.0,
    'san_giuong_kh': 15,
    'san_cong_suat_giuong': 91,
    'san_kham_khoa': 5076,
    'san_xn': 8359,
    'san_xq': 106,
    'san_sa': 2904,
    'san_dt': 476,
    'san_tt': 379,
    'san_pt': 79,
    'san_sanh_thuong': 266,
    'san_sanh_mo': 66,

    // Phụ lục 7: Khoa Truyền Nhiễm
    'tn_doanh_thu_kh': 4316995785,
    'tn_so_bn_dtnt': 1896,
    'tn_tong_ngay_dtnt': 11974,
    'tn_ngay_dt_tb': 6.31,
    'tn_giuong_kh': 25,
    'tn_cong_suat_giuong': 95,
    'tn_kham_khoa': 1005,
    'tn_xn': 11621,
    'tn_xq': 1735,
    'tn_sa': 1760,
    'tn_dt': 1415,
    'tn_tt': 1641,

    // Phụ lục 8: Khoa Cấp cứu
    'cc_doanh_thu_kh': 4213870764,
    'cc_so_bn_dtnt': 3507,
    'cc_tong_ngay_dtnt': 4581,
    'cc_ngay_dt_tb': 2.0,
    'cc_giuong_kh': 15,
    'cc_cong_suat_giuong': 85,
    'cc_xn': 17670,
    'cc_xq': 3129,
    'cc_sa': 423,
    'cc_dt': 3385,
    'cc_tt_noi_khoa': 5735,

    // Phụ lục 9: Khoa YHCT
    'yhct_doanh_thu_kh': 3834234538,
    'yhct_kham_benh': 14170,
    'yhct_so_bn_dt_ngoai_tru': 774,
    'yhct_xn': 1024,
    'yhct_tt': 19426,
    'yhct_xq': 1809,
    'yhct_sa': 944,

    // Phụ lục 10: Khoa Xét nghiệm
    'xn_doanh_thu_kh': 6640026000,
    'xn_hao_phi_hc': 790861128,
    'xn_huyet_hoc': 55980,
    'xn_hoa_sinh': 123880,
    'xn_mien_dich': 7370,
    'xn_khac': 1853,

    // Phụ lục 11: Khoa CĐHA
    'cdha_doanh_thu_kh': 5163455040,
    'cdha_hao_phi_hc': 17000000,
    'cdha_xq': 38950,
    'cdha_sa': 24688,
    'cdha_do_dien_tim': 19559,
    'cdha_ns_th': 734,

    // Generic Quality KPIs (Plan values from PDF)
    'quality_bhyt_reject_rate': 1, // <= 1%
    'quality_record_completeness': 98, // >= 98%
    'quality_antibiotic_rational_use': 95, // >= 95%
    'quality_record_finalization_rate': 95, // >= 95-98%
    'yhct_quality_drug_use_rate': 95, // >= 95%
    'research_projects': 1, // >= 1
    'research_new_protocols': 1, // >= 1-2
};


const generateRandomKpis = (kpiIds: string[]): KPI[] => {
    return kpiIds.map(id => {
        const def = kpiDefinitionMap.get(id);
        if (!def) return null;

        // Use official plan if available, otherwise generate a plausible random one
        let plan = kpiPlanData[id];
        if (plan === undefined) {
            // For KPIs without specific numeric targets (e.g., "Giảm so với 2025")
            // we'll generate a plausible random value.
            plan = def.unit === '%' ? Math.floor(5 + Math.random() * 10) : Math.floor(Math.random() * 10000 + 500);
        }

        // Generate a realistic 'actual' value based on the plan
        let actual;
        const randomness = 0.8 + Math.random() * 0.4; // between 80% and 120%

        if (def.unit === '%') {
             // For percentage KPIs, the logic is more nuanced
            if (id === 'quality_bhyt_reject_rate') { // Lower is better
                 actual = plan * (0.2 + Math.random() * 1.3); // Can be better or worse
            } else { // Higher is better
                 actual = plan * (0.95 + Math.random() * 0.07); // Fluctuate between 95% and 102% of the target
            }
        } else {
            actual = plan * randomness;
        }

        return {
            id: def.id,
            name: def.name,
            unit: def.unit,
            plan: plan,
            actual: def.unit ==='đồng' ? Math.round(actual) : Math.round(actual * 100) / 100, // Round to 2 decimals, except for currency
        }
    }).filter((kpi): kpi is KPI => kpi !== null);
};

const departments: Department[] = DEPARTMENTS.map(deptInfo => ({
    id: deptInfo.id,
    name: deptInfo.name,
    kpis: generateRandomKpis(DEPARTMENT_KPI_MAP[deptInfo.id] || [])
}));


const doctors: Doctor[] = [
  { id: 'bs01', name: 'Nguyễn Văn An', departmentId: 'noi', revenue: 125000000, servicesOrdered: 320 },
  { id: 'bs02', name: 'Trần Thị Bình', departmentId: 'ngoai', revenue: 250000000, servicesOrdered: 150 },
  { id: 'bs03', name: 'Lê Hoàng Cường', departmentId: 'kb', revenue: 95000000, servicesOrdered: 550 },
  { id: 'bs04', name: 'Phạm Thùy Dung', departmentId: 'san', revenue: 180000000, servicesOrdered: 210 },
  { id: 'bs05', name: 'Võ Minh Hải', departmentId: 'nhi', revenue: 110000000, servicesOrdered: 400 },
  { id: 'bs06', name: 'Đặng Thị Em', departmentId: 'noi', revenue: 115000000, servicesOrdered: 290 },
].sort((a, b) => b.revenue - a.revenue);

const icd10: ICD10[] = [
  { code: 'J06.9', description: 'Nhiễm khuẩn hô hấp trên cấp tính không xác định', cases: 1205, treatmentDays: 4820, revenue: 850000000 },
  { code: 'I10', description: 'Tăng huyết áp vô căn (nguyên phát)', cases: 980, treatmentDays: 3920, revenue: 750000000 },
  { code: 'E11', description: 'Đái tháo đường týp 2', cases: 850, treatmentDays: 4250, revenue: 920000000 },
  { code: 'K30', description: 'Chứng khó tiêu', cases: 760, treatmentDays: 2280, revenue: 450000000 },
  { code: 'A09', description: 'Tiêu chảy và viêm dạ dày-ruột do nhiễm khuẩn', cases: 650, treatmentDays: 2600, revenue: 580000000 },
].sort((a, b) => b.cases - a.cases);

const topServices: TopService[] = ([
  { id: 'sv01', name: 'Tổng phân tích tế bào máu ngoại vi', type: 'service', count: 15200, revenue: 912000000 },
  { id: 'sv02', name: 'Siêu âm ổ bụng tổng quát', type: 'service', count: 8500, revenue: 1275000000 },
  { id: 'sv03', name: 'Chụp X-quang tim phổi thẳng', type: 'service', count: 7800, revenue: 702000000 },
  { id: 'th01', name: 'Paracetamol 500mg', type: 'drug', count: 55000, revenue: 275000000 },
  { id: 'vt01', name: 'Bơm tiêm 5ml', type: 'supply', count: 82000, revenue: 164000000 },
] as TopService[]).sort((a, b) => b.revenue - a.revenue);

const overallKpis: KPI[] = generateRandomKpis(DEPARTMENT_KPI_MAP['all'] || []);

export const mockData: AppData = {
  departments,
  doctors,
  icd10,
  topServices,
  overallKpis
};

export const getMockData = (): Promise<AppData> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(mockData), 500);
  });
};

export const getDepartmentData = (id: string): Promise<Department | undefined> => {
    return new Promise(resolve => {
        setTimeout(() => resolve(mockData.departments.find(d => d.id === id)), 300);
    })
}
