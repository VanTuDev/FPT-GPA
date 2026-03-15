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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      {/* Nền trang trí */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="w-full max-w-md relative fade-in">
        {/* Logo & tiêu đề */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl shadow-lg mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">GPA Calculator</h1>
          <p className="text-muted-foreground mt-1">Hệ thống tính GPA đại học</p>
        </div>

        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl">Thông tin sinh viên</CardTitle>
            <CardDescription>
              Nhập thông tin để bắt đầu theo dõi kết quả học tập
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Họ tên */}
              <div className="space-y-1.5">
                <Label htmlFor="hoTen">Họ và tên</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="hoTen"
                    placeholder="Nguyễn Văn A"
                    className="pl-9"
                    value={form.hoTen}
                    onChange={(e) => handleChange("hoTen", e.target.value)}
                  />
                </div>
                {loi.hoTen && <p className="text-xs text-destructive">{loi.hoTen}</p>}
              </div>

              {/* Mã SV */}
              <div className="space-y-1.5">
                <Label htmlFor="maSV">Mã sinh viên</Label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="maSV"
                    placeholder="SE171234"
                    className="pl-9 uppercase"
                    value={form.maSV}
                    onChange={(e) => handleChange("maSV", e.target.value.toUpperCase())}
                  />
                </div>
                {loi.maSV && <p className="text-xs text-destructive">{loi.maSV}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="se171234@fpt.edu.vn"
                    className="pl-9"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                  />
                </div>
                {loi.email && <p className="text-xs text-destructive">{loi.email}</p>}
              </div>

              <Button type="submit" className="w-full h-11 text-base" disabled={dangTai}>
                {dangTai ? (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    Đang vào...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Bắt đầu
                    <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Dữ liệu được lưu cục bộ trên thiết bị của bạn
        </p>
      </div>
    </div>
  );
}
