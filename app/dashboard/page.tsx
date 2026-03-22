"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  TrendingUp, BookOpen, Target, Award,
  Plus, ChevronRight, BarChart3, Sparkles
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { layThongTinSV, layGPAData } from "@/lib/storage";
import { xepLoai, mauXepLoai } from "@/lib/gpa";
import { GPAData, ThongTinSinhVien } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const [sv, setSV] = useState<ThongTinSinhVien | null>(null);
  const [data, setData] = useState<GPAData | null>(null);

  useEffect(() => {
    setSV(layThongTinSV());
    setData(layGPAData());
  }, []);

  const gpaTichLuy = data?.gpaTichLuy ?? 0;
  const tongTC = data?.tongTinChiTichLuy ?? 0;
  const cacKy = data?.cacKy ?? [];

  // Dữ liệu biểu đồ
  const chartData = cacKy.map((k) => ({
    name: `Kỳ ${k.kyHoc}`,
    gpaKy: k.gpaKy,
    gpaTL: 0, // sẽ tính dưới
  }));
  // Tính GPA tích lũy theo từng kỳ
  let tongDiem = 0, tongTC2 = 0;
  cacKy.forEach((k, i) => {
    k.monHoc.forEach((m) => {
      tongDiem += m.diemGPA * m.tinChi;
      tongTC2 += m.tinChi;
    });
    chartData[i].gpaTL = Math.round((tongDiem / (tongTC2 || 1)) * 100) / 100;
  });

  const kyGanNhat = cacKy[cacKy.length - 1];

  return (
    <div className="space-y-8 fade-in">
      {/* Tiêu đề */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Xin chào, {sv?.hoTen?.split(" ").pop()} 👋
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Chào mừng bạn quay trở lại. Hãy cùng xem kết quả học tập nhé!
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white/50 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/50 shadow-sm slide-up">
           <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-100">Kỳ {cacKy.length}</Badge>
           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{sv?.maSV}</span>
        </div>
      </div>

      {/* Cards thống kê */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {/* GPA tích lũy */}
        <Card className="col-span-2 lg:col-span-1 border-0 shadow-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-blue-500 text-white hover-glow transition-all duration-500 hover:scale-[1.02] slide-up">
          <CardContent className="p-6 relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-3xl" />
            <div className="flex items-center justify-between mb-4">
              <p className="text-blue-100 text-sm font-bold uppercase tracking-wider">GPA Tích lũy</p>
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <p className="text-5xl font-black">{gpaTichLuy.toFixed(2)}</p>
            <div className="flex items-center gap-2 mt-4">
               <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full border border-white/30 font-black uppercase">
                {xepLoai(gpaTichLuy)}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Tín chỉ */}
        <Card className="border-0 shadow-xl glass hover-glow transition-all duration-500 hover:scale-[1.02] slide-up delay-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Tín chỉ</p>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
            <p className="text-4xl font-black text-slate-800">{tongTC}</p>
            <p className="text-xs font-medium text-slate-400 mt-1 italic">tín chỉ tích lũy</p>
          </CardContent>
        </Card>

        {/* Số kỳ */}
        <Card className="border-0 shadow-xl glass hover-glow transition-all duration-500 hover:scale-[1.02] slide-up delay-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Số kỳ</p>
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                <BarChart3 className="w-5 h-5" />
              </div>
            </div>
            <p className="text-4xl font-black text-slate-800">{cacKy.length}</p>
            <p className="text-xs font-medium text-slate-400 mt-1 italic">kỳ đã lưu</p>
          </CardContent>
        </Card>

        {/* Xếp loại */}
        <Card className="border-0 shadow-xl glass hover-glow transition-all duration-500 hover:scale-[1.02] slide-up delay-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Xếp loại</p>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <p className="text-2xl font-black text-slate-800">{xepLoai(gpaTichLuy)}</p>
            <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-1000"
                  style={{ width: `${(gpaTichLuy / 4) * 100}%` }}
                />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Biểu đồ & kỳ gần nhất */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Biểu đồ GPA */}
        <Card className="lg:col-span-3 border-0 shadow-2xl glass overflow-hidden slide-up delay-200">
          <CardHeader className="pb-6 border-b border-slate-100/50">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold">Biểu đồ tăng trưởng</CardTitle>
                <CardDescription>GPA từng kỳ và lộ trình tích lũy</CardDescription>
              </div>
              <div className="flex gap-2">
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-blue-500" /> <span className="text-[10px] font-bold text-slate-400">KỲ</span></div>
                 <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> <span className="text-[10px] font-bold text-slate-400">TÍCH LŨY</span></div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8">
            {cacKy.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center text-muted-foreground">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 transition-transform hover:scale-110">
                  <BarChart3 className="w-8 h-8 opacity-20" />
                </div>
                <p className="text-sm font-medium">Bạn chưa nhập dữ liệu nào</p>
                <Link href="/dashboard/gpa" className="mt-4">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
                    <Plus className="w-4 h-4 mr-1.5" /> Bắt đầu ngay
                  </Button>
                </Link>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={chartData} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="colorGPA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }} />
                  <YAxis domain={[0, 4]} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px' }}
                    itemStyle={{ fontWeight: 'bold', fontSize: '12px' }}
                  />
                  <Line type="monotone" dataKey="gpaKy" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6, fill: '#3b82f6', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="gpaTL" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 3, stroke: '#fff' }} strokeDasharray="8 5" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Kỳ gần nhất */}
        <Card className="lg:col-span-2 border-0 shadow-2xl glass slide-up delay-300">
          <CardHeader className="pb-6 border-b border-slate-100/50">
            <CardTitle className="text-lg font-bold">Kỳ gần nhất</CardTitle>
            {kyGanNhat && (
              <CardDescription>Cập nhật kết quả Kỳ {kyGanNhat.kyHoc}</CardDescription>
            )}
          </CardHeader>
          <CardContent className="pt-6">
            {!kyGanNhat ? (
              <div className="h-56 flex flex-col items-center justify-center text-muted-foreground opacity-50">
                 <div className="w-12 h-12 border-2 border-dashed border-slate-300 rounded-full mb-3" />
                <p className="text-xs font-bold uppercase tracking-widest">Đang chờ dữ liệu</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-center py-6 bg-gradient-to-br from-slate-50 to-white rounded-3xl border border-slate-100">
                  <div className="text-center">
                    <p className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-blue-600">
                      {kyGanNhat.gpaKy.toFixed(2)}
                    </p>
                    <Badge className={`mt-3 px-3 py-1 font-black ${mauXepLoai(kyGanNhat.gpaKy)} shadow-sm`}>
                      {xepLoai(kyGanNhat.gpaKy)}
                    </Badge>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Danh sách môn học</p>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {kyGanNhat.monHoc.map((m, i) => (
                      <div key={m.maMon} className="flex justify-between items-center bg-white/40 p-3 rounded-xl border border-white/60 hover:border-blue-200 transition-colors slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-700">{m.maMon}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{m.tinChi} Tín chỉ</span>
                        </div>
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-black text-xs">
                          {m.diemGPA.toFixed(1)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        <Link href="/dashboard/gpa">
          <Card className="border-0 shadow-xl glass hover-scale slide-up delay-500 overflow-hidden group cursor-pointer">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full transition-all group-hover:w-32 group-hover:h-32 opacity-50" />
            <CardContent className="p-6 flex items-center gap-5">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:rotate-12 transition-transform">
                <Plus className="w-7 h-7" />
              </div>
              <div>
                <p className="font-black text-slate-800">Nhập điểm</p>
                <p className="text-xs font-medium text-slate-400">Cập nhật kết quả</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/target">
          <Card className="border-0 shadow-xl glass hover-scale slide-up delay-500 overflow-hidden group cursor-pointer" style={{ animationDelay: '600ms' }}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full transition-all group-hover:w-32 group-hover:h-32 opacity-50" />
            <CardContent className="p-6 flex items-center gap-5">
              <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 group-hover:rotate-12 transition-transform">
                <Target className="w-7 h-7" />
              </div>
              <div>
                <p className="font-black text-slate-800">Mục tiêu GPA</p>
                <p className="text-xs font-medium text-slate-400">Dự báo lộ trình</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/dashboard/subject-target" className="sm:col-span-2 lg:col-span-1">
          <Card className="border-0 shadow-xl glass hover-scale slide-up delay-500 overflow-hidden group cursor-pointer" style={{ animationDelay: '700ms' }}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-bl-full transition-all group-hover:w-32 group-hover:h-32 opacity-50" />
            <CardContent className="p-6 flex items-center gap-5">
              <div className="w-14 h-14 bg-purple-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-purple-200 group-hover:rotate-12 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <div>
                <p className="font-black text-slate-800">Mục tiêu môn</p>
                <p className="text-xs font-medium text-slate-400">Phân tích đầu điểm</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
