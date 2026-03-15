// ============================================================
// LIB - LocalStorage utils
// ============================================================

import { ThongTinSinhVien, GPAData } from "@/types";

const KEY_SINH_VIEN = "gpa_sv_info";
const KEY_GPA_DATA = "gpa_data";

export function luuThongTinSV(sv: ThongTinSinhVien) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY_SINH_VIEN, JSON.stringify(sv));
}

export function layThongTinSV(): ThongTinSinhVien | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(KEY_SINH_VIEN);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function xoaThongTinSV() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY_SINH_VIEN);
}

export function luuGPAData(data: GPAData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY_GPA_DATA, JSON.stringify(data));
}

export function layGPAData(): GPAData | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(KEY_GPA_DATA);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function xoaGPAData() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY_GPA_DATA);
}

export function xoaTatCa() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY_SINH_VIEN);
  localStorage.removeItem(KEY_GPA_DATA);
}
