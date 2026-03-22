"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, User, Hash, Mail, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { luuThongTinSV, layThongTinSV } from "@/lib/storage";

export default function TrangDangNhap() {
  const router = useRouter();
  const [form, setForm] = useState({ hoTen: "", maSV: "", email: "" });
  const [loi, setLoi] = useState<Record<string, string>>({});
  const [dangTai, setDangTai] = useState(false);

  useEffect(() => {
    const sv = layThongTinSV();
    if (sv) router.replace("/dashboard");
  }, [router]);

  function validate() {
    const errors: Record<string, string> = {};
    if (!form.hoTen.trim()) errors.hoTen = "Vui lòng nhập họ tên";
    if (!form.maSV.trim()) errors.maSV = "Vui lòng nhập mã sinh viên";
    if (!form.email.trim()) {
      errors.email = "Vui lòng nhập email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Email không hợp lệ";
    }
    return errors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setLoi(errors);
      return;
    }
    setDangTai(true);
    luuThongTinSV(form);
    setTimeout(() => router.push("/dashboard"), 600);
  }

  function handleChange(field: string, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
    if (loi[field]) setLoi((p) => ({ ...p, [field]: "" }));
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md relative fade-in">
        {/* Logo & tiêu đề */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-xl mb-4 slide-up">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">GPA Calculator</h1>
          <p className="text-slate-500 font-medium mt-1">Hệ thống quản lý học tập thông minh</p>
        </div>

        <Card className="shadow-2xl border-0 glass animate-in">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold">Thông tin sinh viên</CardTitle>
            <CardDescription className="font-medium">
              Nhập thông tin để bắt đầu theo dõi kết quả học tập
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Họ tên */}
              <div className="space-y-1.5">
                <Label htmlFor="hoTen" className="text-xs font-black uppercase tracking-widest text-slate-400">Họ và tên</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="hoTen"
                    placeholder="Nguyễn Văn A"
                    className="pl-9 bg-white/50 border-slate-200/50 h-11"
                    value={form.hoTen}
                    onChange={(e) => handleChange("hoTen", e.target.value)}
                  />
                </div>
                {loi.hoTen && <p className="text-[10px] font-bold text-destructive uppercase tracking-wider">{loi.hoTen}</p>}
              </div>

              {/* Mã SV */}
              <div className="space-y-1.5">
                <Label htmlFor="maSV" className="text-xs font-black uppercase tracking-widest text-slate-400">Mã sinh viên</Label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="maSV"
                    placeholder="SE171234"
                    className="pl-9 uppercase bg-white/50 border-slate-200/50 h-11"
                    value={form.maSV}
                    onChange={(e) => handleChange("maSV", e.target.value.toUpperCase())}
                  />
                </div>
                {loi.maSV && <p className="text-[10px] font-bold text-destructive uppercase tracking-wider">{loi.maSV}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-slate-400">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="se171234@fpt.edu.vn"
                    className="pl-9 bg-white/50 border-slate-200/50 h-11"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                </div>
                {loi.email && <p className="text-[10px] font-bold text-destructive uppercase tracking-wider">{loi.email}</p>}
              </div>

              <Button type="submit" className="w-full h-12 text-base font-bold bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200" disabled={dangTai}>
                {dangTai ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    Đang vào...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Bắt đầu trải nghiệm
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-6 slide-up delay-300">
          Dữ liệu được lưu cục bộ an toàn
        </p>
      </div>
    </div>
  );
}
