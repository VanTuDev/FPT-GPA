// ============================================================
// TYPES - Hệ thống GPA Đại học
// ============================================================

export type HeThongDiem = 4 | 10;

export interface ThongTinSinhVien {
  hoTen: string;
  maSV: string;
  email: string;
}

export interface MonHoc {
  maMon: string;
  tenMon?: string;
  tinChi: number;
  diem: number | string; // điểm thô (hệ 4: A, B+... | hệ 10: số)
  diemGPA: number; // điểm đã quy đổi sang hệ 4
  kyHoc: number; // 0-9
}

export interface KyHocData {
  kyHoc: number;
  monHoc: MonHoc[];
  gpaKy: number;
  tongTinChi: number;
}

export interface GPAData {
  sinhVien: ThongTinSinhVien;
  heThongDiem: HeThongDiem;
  cacKy: KyHocData[];
  gpaTichLuy: number;
  tongTinChiTichLuy: number;
}

export type TargetMode = "semester_target" | "year_target" | "overall_target";

export interface TargetGPAInput {
  mode: TargetMode;
  targetGPA: number;
  kyHienTai?: number;
  namHienTai?: number; // 1, 2, 3, 4
  tinChiConLai: number;
}

export interface TargetGPAResult {
  targetGPA: number;
  gpaTichLuyHienTai: number;
  diemTichLuyHienTai: number;
  tinChiTichLuyHienTai: number;
  tinChiConLai: number;
  diemCanDat: number;
  gpaCanDat: number;
  diemDeXuat: string;
  bestCaseGPA: number;
  worstCaseGPA: number;
  projectedGPA: number;
  khaDi: boolean;
}

// Danh sách môn theo kỳ (từ system prompt)
export const DANH_SACH_MON: Record<number, string[]> = {
  0: [
    "COV111","COV121","COV131","ENT103","ENT104","ENT203",
    "ENT303","ENT304","ENT403","ENT404","ENT503","EPT202",
    "TRANS4","TRANS5","TRANS6",
  ],
  1: [
    "ASI101","CEA201","CSI104","CSI105","CSI106","DRS102",
    "DTG111","EAW211","ECN101","ECO102","ECO111","ECR201",
    "ECR202","ENG302c","ENH301","ENM112c","ENM301","ENM302",
    "ENP102","FMM101","HMO102","JPD116","JPD126","KRL112",
    "LAE101","MAC102","MAE101","MED201","MGT103","MKT101",
    "PFP191","PRF192","SDI101m","SSC102","SSL101c",
  ],
  2: [
    "ACC101","AET101","AET102","AIG201c","AIG202c","CMC201",
    "CPP201b","CSD203","DRP101","DTG201","EAL201","EAW221",
    "ECB101","ECN211","ECO121","ECL201","ENH401","ENM211c",
    "ENM401","EVN202","FOM200","HOM202","HOM301c","IAO201c",
    "IAO202","JPD216","JPD226","KRL122","LAB221c","LTG202",
    "MAD101","MMK101","MMP201","NWC203c","NWC204","OBE102c",
    "OSG202","PRN212","PRO191","PRO192","PRO201","SCC201",
    "SSC101","SSG104","TAB201",
  ],
  6: ["ENW492c","NLP301c","OJT202"],
  9: [
    "HCM201","HCM202","ISP490","MLN131","SEC102c",
    "SEO201c","SEP490","VNR201","VNR202",
  ],
};

// Bảng quy đổi hệ 4
export const BANG_QUY_DOI_HE4: Record<string, number> = {
  A: 4.0,
  "A-": 3.7,
  "B+": 3.5,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.5,
  C: 2.0,
  D: 1.0,
  F: 0,
};

export const CAC_KY_HE4 = ["A", "A-", "B+", "B", "B-", "C+", "C", "D", "F"];
