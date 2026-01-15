
export const DEPARTMENTS = [
  { id: 'kb', name: 'Khoa Khám bệnh' },
  { id: 'noi', name: 'Khoa Nội' },
  { id: 'ngoai', name: 'Khoa Ngoại - Phẫu thuật - Gây mê hồi sức' },
  { id: 'nhi', name: 'Khoa Nhi' },
  { id: 'san', name: 'Khoa Chăm sóc sức khỏe sinh sản và Phụ sản' },
  { id: 'tn', name: 'Khoa Truyền nhiễm' },
  { id: 'cc', name: 'Khoa Cấp cứu - Hồi sức tích cực và Chống độc' },
  { id: 'yhct', name: 'Khoa Y học cổ truyền và Phục hồi chức năng' },
  { id: 'xn', name: 'Khoa Xét nghiệm - Kiểm soát nhiễm khuẩn' },
  { id: 'cdha', name: 'Khoa Chẩn đoán hình ảnh' },
];

export const KPI_CATEGORIES = {
  DOANH_THU: 'Chỉ tiêu Doanh thu',
  CHUYEN_MON: 'Chỉ tiêu Khối lượng chuyên môn',
  CHAT_LUONG: 'Chất lượng, BHYT, Sử dụng thuốc – Kháng sinh',
  NCKH: 'Nghiên cứu khoa học, Sáng kiến cải tiến chất lượng'
};

export interface KpiDefinition {
  id: string;
  name: string;
  unit: string;
  category: keyof typeof KPI_CATEGORIES;
  isSummary?: boolean;
}

export const ALL_KPIS: KpiDefinition[] = [
    // Phụ lục 1: TTYT
    { id: 'ttyt_giuong_kh', name: 'Giường kế hoạch', unit: 'Giường', category: 'CHUYEN_MON' },
    { id: 'ttyt_giuong_tk', name: 'Giường thực kê', unit: 'Giường', category: 'CHUYEN_MON', isSummary: true },
    { id: 'ttyt_cong_suat_giuong', name: 'Công suất sử dụng giường bệnh', unit: '%', category: 'CHUYEN_MON' },
    { id: 'ttyt_kham_chung', name: 'Khám bệnh chung', unit: 'Lượt', category: 'CHUYEN_MON', isSummary: true },
    { id: 'ttyt_kham_sk', name: 'Khám sức khỏe', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ttyt_dieu_tri_ngoai_tru', name: 'Điều trị ngoại trú', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ttyt_dieu_tri_noi_tru', name: 'Điều trị nội trú', unit: 'Lượt', category: 'CHUYEN_MON', isSummary: true },
    { id: 'ttyt_tong_ngay_dtnt', name: 'Tổng số ngày điều trị nội trú', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'ttyt_ngay_dt_tb', name: 'Ngày điều trị trung bình', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'ttyt_pt_loai_3', name: 'Phẫu thuật từ loại 3 trở lên', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'ttyt_thu_thuat', name: 'Các thủ thuật', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'ttyt_so_ca_sinh', name: 'Số ca sinh', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'ttyt_sanh_thuong', name: 'Sanh thường', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'ttyt_sanh_mo', name: 'Sanh mổ', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'ttyt_xet_nghiem', name: 'Xét nghiệm', unit: 'Lần', category: 'CHUYEN_MON' },
    { id: 'ttyt_x_quang', name: 'Chụp X quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ttyt_dientim', name: 'Điện tâm đồ và Ghi điện tim cấp cứu', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ttyt_sieu_am', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ttyt_ns_tmh', name: 'Nội soi tai mũi họng', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ttyt_ns_th', name: 'Nội soi tiêu hóa', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ttyt_doanh_thu', name: 'Doanh thu', unit: 'đồng', category: 'DOANH_THU', isSummary: true },

    // Khoa Khám Bệnh
    { id: 'kb_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'kb_tong_kham_ngoai_tru', name: 'Tổng số lượt khám bệnh ngoại trú', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'kb_kham_bhyt', name: 'Số lượt khám BHYT', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'kb_kham_dv', name: 'Số lượt khám dịch vụ', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'kb_kham_sk', name: 'Số lượt khám sức khỏe', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'kb_tai_kham_hen', name: 'Số lượt tái khám theo hẹn', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'kb_ty_le_bn_quay_lai', name: 'Tỷ lệ bệnh nhân quay lại tái khám', unit: '%', category: 'CHUYEN_MON' },
    { id: 'kb_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'kb_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'kb_sa', name: 'Siêu âm', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'kb_dt', name: 'Điện tim (điện tâm đồ)', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'kb_ns_th', name: 'Nội soi tiêu hóa', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'kb_ns_tmh', name: 'Nội soi tai mũi họng', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'kb_tt', name: 'Thủ thuật', unit: 'Ca', category: 'CHUYEN_MON' },

    // Khoa Nội
    { id: 'noi_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'noi_so_bn_dtnt', name: 'Số người bệnh điều trị nội trú', unit: 'BN', category: 'CHUYEN_MON' },
    { id: 'noi_tong_ngay_dtnt', name: 'Tổng số ngày điều trị nội trú', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'noi_ngay_dt_tb', name: 'Ngày điều trị trung bình', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'noi_giuong_kh', name: 'Giường bệnh kế hoạch', unit: 'Giường', category: 'CHUYEN_MON' },
    { id: 'noi_cong_suat_giuong', name: 'Công suất sử dụng giường', unit: '%', category: 'CHUYEN_MON' },
    { id: 'noi_kham_khoa', name: 'Số lượt khám do khoa quản lý', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'noi_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    // FIX: Corrected typo 'CHuyen_MON' to 'CHUYEN_MON'
    { id: 'noi_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'noi_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'noi_dt', name: 'Điện tim (ECG)', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'noi_ns_th', name: 'Nội soi tiêu hóa', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'noi_tt', name: 'Số ca thủ thuật', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Khoa Ngoại
    { id: 'ngoai_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'ngoai_so_bn_dtnt', name: 'Số người bệnh điều trị nội trú', unit: 'BN', category: 'CHUYEN_MON' },
    { id: 'ngoai_tong_ngay_dtnt', name: 'Tổng số ngày điều trị nội trú', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'ngoai_ngay_dt_tb', name: 'Ngày điều trị trung bình', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'ngoai_giuong_kh', name: 'Giường bệnh kế hoạch', unit: 'Giường', category: 'CHUYEN_MON' },
    { id: 'ngoai_cong_suat_giuong', name: 'Công suất sử dụng giường bệnh', unit: '%', category: 'CHUYEN_MON' },
    { id: 'ngoai_kham_khoa', name: 'Số lượt khám bệnh do khoa quản lý', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ngoai_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ngoai_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ngoai_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ngoai_dt', name: 'Điện tim (ECG)', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ngoai_tt', name: 'Số ca thủ thuật', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'ngoai_pt_tt', name: 'Số ca Phẫu thuật và Thủ thuật', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Khoa Nhi
    { id: 'nhi_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'nhi_so_bn_dtnt', name: 'Số người bệnh điều trị nội trú', unit: 'BN', category: 'CHUYEN_MON' },
    { id: 'nhi_tong_ngay_dtnt', name: 'Tổng số ngày điều trị nội trú', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'nhi_ngay_dt_tb', name: 'Ngày điều trị trung bình', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'nhi_giuong_kh', name: 'Giường bệnh kế hoạch', unit: 'Giường', category: 'CHUYEN_MON' },
    { id: 'nhi_cong_suat_giuong', name: 'Công suất sử dụng giường bệnh', unit: '%', category: 'CHUYEN_MON' },
    { id: 'nhi_kham_khoa', name: 'Số lượt khám do khoa quản lý', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'nhi_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'nhi_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'nhi_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'nhi_dt', name: 'Điện tim ECG', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'nhi_tt', name: 'Số ca thủ thuật', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Khoa Sản
    { id: 'san_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'san_so_bn_dtnt', name: 'Số người bệnh điều trị nội trú', unit: 'BN', category: 'CHUYEN_MON' },
    { id: 'san_tong_ngay_dtnt', name: 'Tổng số ngày điều trị nội trú', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'san_ngay_dt_tb', name: 'Ngày điều trị trung bình', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'san_giuong_kh', name: 'Giường bệnh kế hoạch', unit: 'Giường', category: 'CHUYEN_MON' },
    { id: 'san_cong_suat_giuong', name: 'Công suất sử dụng giường bệnh', unit: '%', category: 'CHUYEN_MON' },
    { id: 'san_kham_khoa', name: 'Số lượt khám do khoa quản lý', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_dt', name: 'Điện tim (ECG)', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_tt', name: 'Số ca thủ thuật', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_pt', name: 'Số ca phẫu thuật', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_sanh_thuong', name: 'Sanh thường', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'san_sanh_mo', name: 'Sanh mổ', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Khoa Truyền nhiễm
    { id: 'tn_doanh_thu_kh', name: 'Kế hoạch doanh thu năm 2026', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'tn_so_bn_dtnt', name: 'Số người bệnh điều trị nội trú', unit: 'BN', category: 'CHUYEN_MON' },
    { id: 'tn_tong_ngay_dtnt', name: 'Tổng số ngày điều trị nội trú', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'tn_ngay_dt_tb', name: 'Ngày điều trị trung bình', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'tn_giuong_kh', name: 'Giường bệnh kế hoạch', unit: 'Giường', category: 'CHUYEN_MON' },
    { id: 'tn_cong_suat_giuong', name: 'Công suất sử dụng giường bệnh', unit: '%', category: 'CHUYEN_MON' },
    { id: 'tn_kham_khoa', name: 'Số lượt khám do khoa quản lý', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'tn_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'tn_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'tn_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'tn_dt', name: 'Điện tim (ECG)', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'tn_tt', name: 'Số ca thủ thuật', unit: 'Lượt', category: 'CHUYEN_MON' },
    
    // Khoa Cấp cứu
    { id: 'cc_doanh_thu_kh', name: 'Kế hoạch doanh thu năm 2026', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'cc_so_bn_dtnt', name: 'Số người bệnh điều trị nội trú', unit: 'BN', category: 'CHUYEN_MON' },
    { id: 'cc_tong_ngay_dtnt', name: 'Tổng số ngày điều trị nội trú', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'cc_ngay_dt_tb', name: 'Ngày điều trị trung bình', unit: 'Ngày', category: 'CHUYEN_MON' },
    { id: 'cc_giuong_kh', name: 'Giường bệnh kế hoạch', unit: 'Giường', category: 'CHUYEN_MON' },
    { id: 'cc_cong_suat_giuong', name: 'Công suất sử dụng giường bệnh', unit: '%', category: 'CHUYEN_MON' },
    { id: 'cc_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'cc_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'cc_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'cc_dt', name: 'Điện tim (ECG)', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'cc_tt_noi_khoa', name: 'Số ca thủ thuật nội khoa', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Khoa YHCT
    { id: 'yhct_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'yhct_kham_benh', name: 'Số lượt khám bệnh', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'yhct_so_bn_dt_ngoai_tru', name: 'Số người bệnh điều trị ngoại trú', unit: 'BN', category: 'CHUYEN_MON' },
    { id: 'yhct_xn', name: 'Xét nghiệm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'yhct_tt', name: 'Thủ thuật', unit: 'Ca', category: 'CHUYEN_MON' },
    { id: 'yhct_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'yhct_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Khoa Xét nghiệm
    { id: 'xn_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'xn_hao_phi_hc', name: 'Ước hao phí hóa chất đã sử dụng', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'xn_huyet_hoc', name: 'Huyết học', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'xn_hoa_sinh', name: 'Hóa sinh', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'xn_mien_dich', name: 'Miễn dịch', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'xn_khac', name: 'Khác', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Khoa CĐHA
    { id: 'cdha_doanh_thu_kh', name: 'Kế hoạch doanh thu', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'cdha_hao_phi_hc', name: 'Ước hao phí hóa chất đã sử dụng', unit: 'đồng', category: 'DOANH_THU' },
    { id: 'cdha_xq', name: 'X-quang', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'cdha_sa', name: 'Siêu âm', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'cdha_do_dien_tim', name: 'Đo điện tim', unit: 'Lượt', category: 'CHUYEN_MON' },
    { id: 'cdha_ns_th', name: 'Nội soi tiêu hóa', unit: 'Lượt', category: 'CHUYEN_MON' },

    // Quality & Research KPIs (generic)
    { id: 'quality_bhyt_reject_rate', name: 'Tỷ lệ hồ sơ bệnh án bị BHYT nhắc nhở/đề nghị xuất toán', unit: '%', category: 'CHAT_LUONG' },
    { id: 'quality_record_completeness', name: 'Tỷ lệ hồ sơ bệnh án ghi chép đầy đủ, đúng quy định', unit: '%', category: 'CHAT_LUONG' },
    { id: 'quality_drug_cost_ratio', name: 'Tỷ lệ chi phí thuốc/chi phí điều trị của khoa', unit: '%', category: 'CHAT_LUONG' },
    { id: 'quality_antibiotic_cost_ratio', name: 'Tỷ lệ chi phí kháng sinh/chi phí thuốc', unit: '%', category: 'CHAT_LUONG' },
    { id: 'quality_antibiotic_rational_use', name: 'Tỷ lệ sử dụng kháng sinh hợp lý theo phác đồ', unit: '%', category: 'CHAT_LUONG' },
    { id: 'quality_record_finalization_rate', name: 'Tỷ lệ hoàn thành hồ sơ, khóa viện phí đúng/sớm hạn', unit: '%', category: 'CHAT_LUONG' },
    { id: 'yhct_quality_drug_use_rate', name: 'Tỷ lệ dùng thuốc, cận lâm sàng hợp lý theo phác đồ', unit: '%', category: 'CHAT_LUONG' },
    { id: 'research_projects', name: 'Số đề tài NCKH/sáng kiến cải tiến chất lượng quy mô khoa', unit: 'Đề tài', category: 'NCKH' },
    { id: 'research_new_protocols', name: 'Số quy trình, hướng dẫn chuyên môn được cập nhật/xây dựng mới', unit: 'Quy trình', category: 'NCKH' },
];

const GENERIC_QUALITY_KPIS = ['quality_bhyt_reject_rate', 'quality_record_completeness', 'quality_drug_cost_ratio', 'quality_antibiotic_cost_ratio', 'quality_antibiotic_rational_use', 'quality_record_finalization_rate'];
const GENERIC_RESEARCH_KPIS = ['research_projects', 'research_new_protocols'];

export const DEPARTMENT_KPI_MAP: Record<string, string[]> = {
    'all': ['ttyt_giuong_kh', 'ttyt_giuong_tk', 'ttyt_cong_suat_giuong', 'ttyt_kham_chung', 'ttyt_kham_sk', 'ttyt_dieu_tri_ngoai_tru', 'ttyt_dieu_tri_noi_tru', 'ttyt_tong_ngay_dtnt', 'ttyt_ngay_dt_tb', 'ttyt_pt_loai_3', 'ttyt_thu_thuat', 'ttyt_so_ca_sinh', 'ttyt_sanh_thuong', 'ttyt_sanh_mo', 'ttyt_xet_nghiem', 'ttyt_x_quang', 'ttyt_dientim', 'ttyt_sieu_am', 'ttyt_ns_tmh', 'ttyt_ns_th', 'ttyt_doanh_thu', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    'kb': ['kb_doanh_thu_kh', 'kb_tong_kham_ngoai_tru', 'kb_kham_bhyt', 'kb_kham_dv', 'kb_kham_sk', 'kb_tai_kham_hen', 'kb_ty_le_bn_quay_lai', 'kb_xn', 'kb_xq', 'kb_sa', 'kb_dt', 'kb_ns_th', 'kb_ns_tmh', 'kb_tt', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    // Confirmed: This list includes all defined KPIs for Khoa Nội.
    'noi': ['noi_doanh_thu_kh', 'noi_so_bn_dtnt', 'noi_tong_ngay_dtnt', 'noi_ngay_dt_tb', 'noi_giuong_kh', 'noi_cong_suat_giuong', 'noi_kham_khoa', 'noi_xn', 'noi_xq', 'noi_sa', 'noi_dt', 'noi_ns_th', 'noi_tt', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    'ngoai': ['ngoai_doanh_thu_kh', 'ngoai_so_bn_dtnt', 'ngoai_tong_ngay_dtnt', 'ngoai_ngay_dt_tb', 'ngoai_giuong_kh', 'ngoai_cong_suat_giuong', 'ngoai_kham_khoa', 'ngoai_xn', 'ngoai_xq', 'ngoai_sa', 'ngoai_dt', 'ngoai_tt', 'ngoai_pt_tt', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    'nhi': ['nhi_doanh_thu_kh', 'nhi_so_bn_dtnt', 'nhi_tong_ngay_dtnt', 'nhi_ngay_dt_tb', 'nhi_giuong_kh', 'nhi_cong_suat_giuong', 'nhi_kham_khoa', 'nhi_xn', 'nhi_xq', 'nhi_sa', 'nhi_dt', 'nhi_tt', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    'san': ['san_doanh_thu_kh', 'san_so_bn_dtnt', 'san_tong_ngay_dtnt', 'san_ngay_dt_tb', 'san_giuong_kh', 'san_cong_suat_giuong', 'san_kham_khoa', 'san_xn', 'san_xq', 'san_sa', 'san_dt', 'san_tt', 'san_pt', 'san_sanh_thuong', 'san_sanh_mo', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    'tn': ['tn_doanh_thu_kh', 'tn_so_bn_dtnt', 'tn_tong_ngay_dtnt', 'tn_ngay_dt_tb', 'tn_giuong_kh', 'tn_cong_suat_giuong', 'tn_kham_khoa', 'tn_xn', 'tn_xq', 'tn_sa', 'tn_dt', 'tn_tt', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    'cc': ['cc_doanh_thu_kh', 'cc_so_bn_dtnt', 'cc_tong_ngay_dtnt', 'cc_ngay_dt_tb', 'cc_giuong_kh', 'cc_cong_suat_giuong', 'cc_xn', 'cc_xq', 'cc_sa', 'cc_dt', 'cc_tt_noi_khoa', ...GENERIC_QUALITY_KPIS, ...GENERIC_RESEARCH_KPIS],
    'yhct': ['yhct_doanh_thu_kh', 'yhct_kham_benh', 'yhct_so_bn_dt_ngoai_tru', 'yhct_xn', 'yhct_tt', 'yhct_xq', 'yhct_sa', 'quality_bhyt_reject_rate', 'quality_record_completeness', 'yhct_quality_drug_use_rate', 'quality_record_finalization_rate', ...GENERIC_RESEARCH_KPIS],
    'xn': ['xn_doanh_thu_kh', 'xn_hao_phi_hc', 'xn_huyet_hoc', 'xn_hoa_sinh', 'xn_mien_dich', 'xn_khac', ...GENERIC_RESEARCH_KPIS],
    'cdha': ['cdha_doanh_thu_kh', 'cdha_hao_phi_hc', 'cdha_xq', 'cdha_sa', 'cdha_do_dien_tim', 'cdha_ns_th', ...GENERIC_RESEARCH_KPIS],
};
