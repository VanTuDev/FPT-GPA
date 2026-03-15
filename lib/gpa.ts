// ============================================================
// LIB - Hàm tính GPA
// ============================================================

import {
  HeThongDiem,
  MonHoc,
  KyHocData,
  TargetGPAResult,
  BANG_QUY_DOI_HE4,
} from "@/types";

// Quy đổi điểm hệ 4 (chữ) sang số
export function quyDoiHe4(diem: string): number {
  return BANG_QUY_DOI_HE4[diem.toUpperCase()] ?? 0;
}

// Quy đổi điểm hệ 10 sang hệ 4
export function quyDoiHe10(diem: number): number {
  if (diem >= 9.0) return 4.0;
  if (diem >= 8.5) return 3.7;
  if (diem >= 8.0) return 3.5;
  if (diem >= 7.0) return 3.0;
  if (diem >= 6.5) return 2.7;
  if (diem >= 5.5) return 2.5;
  if (diem >= 5.0) return 2.0;
  if (diem >= 4.0) return 1.0;
  return 0;
}

// Quy đổi điểm GPA về chữ (gợi ý)
export function gpaToGrade(gpa: number): string {
  if (gpa >= 4.0) return "A";
  if (gpa >= 3.7) return "A-";
  if (gpa >= 3.5) return "B+";
  if (gpa >= 3.0) return "B";
  if (gpa >= 2.7) return "B-";
  if (gpa >= 2.5) return "C+";
  if (gpa >= 2.0) return "C";
  if (gpa >= 1.0) return "D";
  return "F";
}

// Quy đổi điểm theo hệ thống
export function quyDoiDiem(diem: number | string, heThong: HeThongDiem): number {
  if (heThong === 4) {
    if (typeof diem === "string") return quyDoiHe4(diem);
    return diem;
  } else {
    if (typeof diem === "number") return quyDoiHe10(diem);
    return 0;
  }
}

// Tính GPA một kỳ
export function tinhGPAKy(monHoc: MonHoc[]): number {
  const tongDiem = monHoc.reduce((sum, m) => sum + m.diemGPA * m.tinChi, 0);
  const tongTinChi = monHoc.reduce((sum, m) => sum + m.tinChi, 0);
  if (tongTinChi === 0) return 0;
  return Math.round((tongDiem / tongTinChi) * 100) / 100;
}

// Tính GPA tích lũy
export function tinhGPATichLuy(cacKy: KyHocData[]): number {
  const allMon = cacKy.flatMap((k) => k.monHoc);
  const tongDiem = allMon.reduce((sum, m) => sum + m.diemGPA * m.tinChi, 0);
  const tongTinChi = allMon.reduce((sum, m) => sum + m.tinChi, 0);
  if (tongTinChi === 0) return 0;
  return Math.round((tongDiem / tongTinChi) * 100) / 100;
}

// Tính target GPA
export function tinhTargetGPA(
  targetGPA: number,
  gpaTichLuy: number,
  tongTinChiDaHoc: number,
  tinChiConLai: number
): TargetGPAResult {
  const tongTinChi = tongTinChiDaHoc + tinChiConLai;
  const diemTichLuyHienTai = gpaTichLuy * tongTinChiDaHoc;

  const targetTotalPoint = targetGPA * tongTinChi;
  const diemCanDat = targetTotalPoint - diemTichLuyHienTai;
  const gpaCanDat = tinChiConLai > 0 ? diemCanDat / tinChiConLai : 0;

  const bestCaseGPA =
    Math.round(
      ((diemTichLuyHienTai + 4.0 * tinChiConLai) / tongTinChi) * 100
    ) / 100;

  const worstCaseGPA =
    Math.round(
      ((diemTichLuyHienTai + 0 * tinChiConLai) / tongTinChi) * 100
    ) / 100;

  const projectedGPA =
    Math.round(
      ((diemTichLuyHienTai + gpaTichLuy * tinChiConLai) / tongTinChi) * 100
    ) / 100;

  const gpaCanDatRounded = Math.round(gpaCanDat * 100) / 100;
  const khaDi = gpaCanDatRounded <= 4.0 && gpaCanDatRounded >= 0;

  return {
    targetGPA,
    gpaTichLuyHienTai: gpaTichLuy,
    diemTichLuyHienTai: Math.round(diemTichLuyHienTai * 100) / 100,
    tinChiTichLuyHienTai: tongTinChiDaHoc,
    tinChiConLai,
    diemCanDat: Math.round(diemCanDat * 100) / 100,
    gpaCanDat: gpaCanDatRounded,
    diemDeXuat: gpaToGrade(gpaCanDatRounded),
    bestCaseGPA: Math.min(bestCaseGPA, 4.0),
    worstCaseGPA: Math.max(worstCaseGPA, 0),
    projectedGPA: Math.min(Math.max(projectedGPA, 0), 4.0),
    khaDi,
  };
}

// Label xếp loại
export function xepLoai(gpa: number): string {
  if (gpa >= 3.6) return "Xuất sắc";
  if (gpa >= 3.2) return "Giỏi";
  if (gpa >= 2.5) return "Khá";
  if (gpa >= 2.0) return "Trung bình";
  if (gpa >= 1.0) return "Yếu";
  return "Kém";
}

export function mauXepLoai(gpa: number): string {
  if (gpa >= 3.6) return "text-emerald-600 bg-emerald-50 border-emerald-200";
  if (gpa >= 3.2) return "text-blue-600 bg-blue-50 border-blue-200";
  if (gpa >= 2.5) return "text-amber-600 bg-amber-50 border-amber-200";
  if (gpa >= 2.0) return "text-orange-600 bg-orange-50 border-orange-200";
  return "text-red-600 bg-red-50 border-red-200";
}
