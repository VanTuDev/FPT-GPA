"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Plus, Trash2, Save, ChevronDown, ChevronUp,
  BookOpen, CheckCircle2, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { layGPAData, layThongTinSV, luuGPAData } from "@/lib/storage";
import { quyDoiDiem, tinhGPAKy, mauXepLoai, xepLoai } from "@/lib/gpa";
import { GPAData, KyHocData, MonHoc, HeThongDiem, CAC_KY_HE4 } from "@/types";

interface MonHocInput {
  id: string;
  maMon: string;
  tinChi: string;
  diem: string;
}

const TAO_MON_MOI = (): MonHocInput => ({
  id: Math.random().toString(36).slice(2),
  maMon: "",
  tinChi: "3",
  diem: "",
});

const CAC_KY = Array.from({ length: 10 }, (_, i) => i);

export default function TrangNhapDiem() {
  const [heThong, setHeThong] = useState<HeThongDiem>(10);
  const [kyChon, setKyChon] = useState(1);
  const [danhSachMon, setDanhSachMon] = useState<MonHocInput[]>([TAO_MON_MOI()]);
  const [gpaData, setGpaData] = useState<GPAData | null>(null);
  const [thongBao, setThongBao] = useState<{ loai: "success" | "error"; noidung: string } | null>(null);
  const [kyMoRong, setKyMoRong] = useState<number | null>(null);

  useEffect(() => {
    const sv = layThongTinSV();
    const saved = layGPAData();
    if (saved) {
      setGpaData(saved);
      setHeThong(saved.heThongDiem);
    } else if (sv) {
      setGpaData({
        sinhVien: sv,
        heThongDiem: 10,
        cacKy: [],
        gpaTichLuy: 0,
        tongTinChiTichLuy: 0,
      });
    }
  }, []);

  // Load dữ liệu kỳ đã có vào form
  useEffect(() => {
    if (!gpaData) return;
    const ky = gpaData.cacKy.find((k) => k.kyHoc === kyChon);
    if (ky) {
      setDanhSachMon(
        ky.monHoc.map((m) => ({
          id: Math.random().toString(36).slice(2),
          maMon: m.maMon,
          tinChi: m.tinChi.toString(),
          diem: m.diem.toString(),
        }))
      );
    } else {
      setDanhSachMon([TAO_MON_MOI()]);
    }
  }, [kyChon, gpaData?.cacKy.length]);

  function themMon() {
    setDanhSachMon((p) => [...p, TAO_MON_MOI()]);
  }

  function xoaMon(id: string) {
    setDanhSachMon((p) => p.filter((m) => m.id !== id));
  }

  function capNhatMon(id: string, field: keyof MonHocInput, value: string) {
    setDanhSachMon((p) =>
      p.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  }

  function luuKy() {
    if (!gpaData) return;

    // Validate
    const loi = danhSachMon.some((m) => !m.maMon.trim() || !m.diem || !m.tinChi);
    if (loi) {
      setThongBao({ loai: "error", noidung: "Vui lòng điền đầy đủ thông tin các môn" });
      setTimeout(() => setThongBao(null), 3000);
      return;
    }

    const monHoc: MonHoc[] = danhSachMon.map((m) => {
      const diemGPA = quyDoiDiem(
        heThong === 10 ? parseFloat(m.diem) : m.diem,
        heThong
      );
      return {
        maMon: m.maMon.toUpperCase().trim(),
        tinChi: parseInt(m.tinChi) || 3,
        diem: heThong === 10 ? parseFloat(m.diem) : m.diem,
        diemGPA,
        kyHoc: kyChon,
      };
    });

    const gpaKy = tinhGPAKy(monHoc);
    const tongTinChi = monHoc.reduce((s, m) => s + m.tinChi, 0);

    const kyMoi: KyHocData = { kyHoc: kyChon, monHoc, gpaKy, tongTinChi };

    const cacKyMoi = gpaData.cacKy.filter((k) => k.kyHoc !== kyChon);
    cacKyMoi.push(kyMoi);
    cacKyMoi.sort((a, b) => a.kyHoc - b.kyHoc);

    const allMon = cacKyMoi.flatMap((k) => k.monHoc);
    const tongDiem = allMon.reduce((s, m) => s + m.diemGPA * m.tinChi, 0);
    const tongTC = allMon.reduce((s, m) => s + m.tinChi, 0);
    const gpaTichLuy = tongTC > 0 ? Math.round((tongDiem / tongTC) * 100) / 100 : 0;

    const dataCapNhat: GPAData = {
      ...gpaData,
      heThongDiem: heThong,
      cacKy: cacKyMoi,
      gpaTichLuy,
      tongTinChiTichLuy: tongTC,
    };

    luuGPAData(dataCapNhat);
    setGpaData(dataCapNhat);
    setThongBao({ loai: "success", noidung: `Đã lưu Kỳ ${kyChon} – GPA: ${gpaKy.toFixed(2)}` });
    setTimeout(() => setThongBao(null), 3000);
  }

  // Preview GPA hiện tại của form
  const previewGPA = useCallback(() => {
    if (danhSachMon.some((m) => !m.diem || !m.tinChi)) return null;
    const monHoc: MonHoc[] = danhSachMon
      .filter((m) => m.diem && m.tinChi)
      .map((m) => ({
        maMon: m.maMon,
        tinChi: parseInt(m.tinChi) || 3,
        diem: heThong === 10 ? parseFloat(m.diem) : m.diem,
        diemGPA: quyDoiDiem(heThong === 10 ? parseFloat(m.diem) : m.diem, heThong),
        kyHoc: kyChon,
      }));
    return tinhGPAKy(monHoc);
  }, [danhSachMon, heThong, kyChon]);

  const gpaNhap = previewGPA();

  return (
    <div className="space-y-6 fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Nhập điểm</h1>
        <p className="text-muted-foreground text-sm mt-1">Cập nhật kết quả từng kỳ học</p>
      </div>

      {/* Thông báo */}
      {thongBao && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium ${
            thongBao.loai === "success"
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {thongBao.loai === "success" ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          {thongBao.noidung}
        </div>
      )}

      <Tabs defaultValue="nhap">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="nhap" className="flex-1 sm:flex-none">Nhập điểm kỳ</TabsTrigger>
          <TabsTrigger value="lichsu" className="flex-1 sm:flex-none">Lịch sử các kỳ</TabsTrigger>
        </TabsList>

        {/* Tab nhập điểm */}
        <TabsContent value="nhap">
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Chọn kỳ */}
                <div className="flex-1">
                  <Label className="text-xs text-muted-foreground mb-1.5 block">Kỳ học</Label>
                  <Select value={kyChon.toString()} onValueChange={(v) => setKyChon(parseInt(v))}>
                    <SelectTrigger className="w-full sm:w-36 bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CAC_KY.map((k) => (
                        <SelectItem key={k} value={k.toString()}>
                          {k === 0 ? "Kỳ 0 (Dự bị)" : `Kỳ ${k}`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Hệ thống điểm */}
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block">Hệ điểm</Label>
                  <Select
                    value={heThong.toString()}
                    onValueChange={(v) => setHeThong(parseInt(v) as HeThongDiem)}
                  >
                    <SelectTrigger className="w-full sm:w-28 bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">Hệ 10</SelectItem>
                      <SelectItem value="4">Hệ 4 (chữ)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Preview GPA */}
              {gpaNhap !== null && (
                <div className={`mt-3 px-3 py-2 rounded-lg border text-sm font-medium ${mauXepLoai(gpaNhap)}`}>
                  Preview GPA kỳ này: <strong>{gpaNhap.toFixed(2)}</strong> – {xepLoai(gpaNhap)}
                </div>
              )}
            </CardHeader>

            <CardContent className="space-y-3">
              {/* Header bảng */}
              <div className="grid grid-cols-12 gap-2 text-xs text-muted-foreground font-medium px-1 hidden sm:grid">
                <div className="col-span-5">Mã môn</div>
                <div className="col-span-2">Tín chỉ</div>
                <div className="col-span-4">
                  Điểm {heThong === 4 ? "(A, B+...)" : "(0–10)"}
                </div>
                <div className="col-span-1" />
              </div>

              {/* Danh sách môn */}
              <div className="space-y-2">
                {danhSachMon.map((mon, idx) => (
                  <div key={mon.id} className="grid grid-cols-12 gap-2 items-center">
                    {/* Số thứ tự - mobile */}
                    <div className="col-span-12 sm:hidden text-xs text-muted-foreground">
                      Môn {idx + 1}
                    </div>

                    <div className="col-span-12 sm:col-span-5">
                      <Input
                        placeholder="VD: MAE101"
                        value={mon.maMon}
                        onChange={(e) => capNhatMon(mon.id, "maMon", e.target.value.toUpperCase())}
                        className="uppercase text-sm"
                      />
                    </div>
                    <div className="col-span-4 sm:col-span-2">
                      <Select
                        value={mon.tinChi}
                        onValueChange={(v) => capNhatMon(mon.id, "tinChi", v)}
                      >
                        <SelectTrigger className="text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <SelectItem key={n} value={n.toString()}>{n} TC</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-6 sm:col-span-4">
                      {heThong === 10 ? (
                        <Input
                          type="number"
                          placeholder="7.5"
                          min={0}
                          max={10}
                          step={0.1}
                          value={mon.diem}
                          onChange={(e) => capNhatMon(mon.id, "diem", e.target.value)}
                          className="text-sm"
                        />
                      ) : (
                        <Select
                          value={mon.diem}
                          onValueChange={(v) => capNhatMon(mon.id, "diem", v)}
                        >
                          <SelectTrigger className="text-sm">
                            <SelectValue placeholder="Chọn" />
                          </SelectTrigger>
                          <SelectContent>
                            {CAC_KY_HE4.map((g) => (
                              <SelectItem key={g} value={g}>{g}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 text-red-400 hover:text-red-600 hover:bg-red-50"
                        onClick={() => xoaMon(mon.id)}
                        disabled={danhSachMon.length === 1}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={themMon} className="flex-1 sm:flex-none">
                  <Plus className="w-4 h-4 mr-1" /> Thêm môn
                </Button>
                <Button size="sm" onClick={luuKy} className="flex-1 sm:flex-none">
                  <Save className="w-4 h-4 mr-1" /> Lưu kỳ {kyChon}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab lịch sử */}
        <TabsContent value="lichsu">
          <div className="space-y-3">
            {gpaData?.cacKy.length === 0 || !gpaData ? (
              <Card className="border-0 shadow-md">
                <CardContent className="py-12 flex flex-col items-center text-muted-foreground">
                  <BookOpen className="w-10 h-10 opacity-30 mb-2" />
                  <p>Chưa có dữ liệu kỳ nào</p>
                </CardContent>
              </Card>
            ) : (
              gpaData.cacKy.map((ky) => (
                <Card key={ky.kyHoc} className="border-0 shadow-md overflow-hidden">
                  <button
                    className="w-full text-left"
                    onClick={() => setKyMoRong(kyMoRong === ky.kyHoc ? null : ky.kyHoc)}
                  >
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <span className="text-primary font-bold text-sm">{ky.kyHoc}</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">Kỳ {ky.kyHoc}</p>
                          <p className="text-xs text-muted-foreground">
                            {ky.monHoc.length} môn · {ky.tongTinChi} tín chỉ
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="font-bold text-lg text-primary">{ky.gpaKy.toFixed(2)}</p>
                          <span className={`text-xs px-1.5 py-0.5 rounded border ${mauXepLoai(ky.gpaKy)}`}>
                            {xepLoai(ky.gpaKy)}
                          </span>
                        </div>
                        {kyMoRong === ky.kyHoc ? (
                          <ChevronUp className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </button>

                  {kyMoRong === ky.kyHoc && (
                    <div className="border-t bg-gray-50 px-4 pb-4">
                      <div className="pt-3 space-y-1">
                        {ky.monHoc.map((m) => (
                          <div key={m.maMon} className="flex items-center justify-between py-1.5 text-sm border-b last:border-0">
                            <div>
                              <span className="font-medium">{m.maMon}</span>
                              <span className="text-muted-foreground ml-2 text-xs">{m.tinChi} TC</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground text-xs">Điểm: {m.diem}</span>
                              <Badge variant="outline">{m.diemGPA.toFixed(1)}</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
