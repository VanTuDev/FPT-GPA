"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  TrendingUp, BookOpen, Target, Award,
  Plus, ChevronRight, BarChart3,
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
    <div className="space-y-6 fade-in">
      {/* Tiêu đề */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Xin chào, {sv?.hoTen?.split(" ").pop()} 👋
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Theo dõi kết quả học tập của bạn
        </p>
      </div>

      {/* Cards thống kê */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* GPA tích lũy */}
        <Card className="col-span-2 lg:col-span-1 border-0 shadow-md bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-blue-100 text-sm font-medium">GPA Tích lũy</p>
              <TrendingUp className="w-5 h-5 text-blue-200" />
            </div>
            <p className="text-4xl font-bold">{gpaTichLuy.toFixed(2)}</p>
            <p className="text-blue-200 text-xs mt-1">/ 4.00</p>
            <div className="mt-3">
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                {xepLoai(gpaTichLuy)}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Tín chỉ */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-muted-foreground text-sm">Tín chỉ</p>
              <BookOpen className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-3xl font-bold">{tongTC}</p>
            <p className="text-xs text-muted-foreground mt-1">tín chỉ tích lũy</p>
          </CardContent>
        </Card>

        {/* Số kỳ */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-muted-foreground text-sm">Số kỳ</p>
              <BarChart3 className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-3xl font-bold">{cacKy.length}</p>
            <p className="text-xs text-muted-foreground mt-1">kỳ đã nhập</p>
          </CardContent>
        </Card>

        {/* Xếp loại */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-muted-foreground text-sm">Xếp loại</p>
              <Award className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-xl font-bold">{xepLoai(gpaTichLuy)}</p>
            <Progress
              value={(gpaTichLuy / 4) * 100}
              className="mt-2 h-1.5"
            />
          </CardContent>
        </Card>
      </div>

      {/* Biểu đồ & kỳ gần nhất */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Biểu đồ GPA */}
        <Card className="lg:col-span-2 border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Biểu đồ GPA theo kỳ</CardTitle>
            <CardDescription>GPA từng kỳ và tích lũy</CardDescription>
          </CardHeader>
          <CardContent>
            {cacKy.length === 0 ? (
              <div className="h-48 flex flex-col items-center justify-center text-muted-foreground">
                <BarChart3 className="w-10 h-10 mb-2 opacity-30" />
                <p className="text-sm">Chưa có dữ liệu</p>
                <Link href="/dashboard/gpa">
                  <Button size="sm" className="mt-3">
                    <Plus className="w-4 h-4 mr-1" /> Nhập điểm
                  </Button>
                </Link>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 4]} tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(v: number, name: string) => [
                      v.toFixed(2),
                      name === "gpaKy" ? "GPA kỳ" : "GPA tích lũy",
                    ]}
                  />
                  <ReferenceLine y={3.6} stroke="#10b981" strokeDasharray="4 4" label={{ value: "XS", fontSize: 10 }} />
                  <ReferenceLine y={3.2} stroke="#3b82f6" strokeDasharray="4 4" label={{ value: "Giỏi", fontSize: 10 }} />
                  <Line type="monotone" dataKey="gpaKy" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="gpaKy" />
                  <Line type="monotone" dataKey="gpaTL" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} strokeDasharray="5 3" name="gpaTL" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Kỳ gần nhất */}
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Kỳ gần nhất</CardTitle>
            {kyGanNhat && (
              <CardDescription>Kỳ {kyGanNhat.kyHoc}</CardDescription>
            )}
          </CardHeader>
          <CardContent>
            {!kyGanNhat ? (
              <div className="h-40 flex items-center justify-center text-muted-foreground">
                <p className="text-sm text-center">Nhập điểm kỳ đầu tiên</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-center py-3">
                  <p className="text-4xl font-bold text-primary">
                    {kyGanNhat.gpaKy.toFixed(2)}
                  </p>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium mt-1 inline-block ${mauXepLoai(kyGanNhat.gpaKy)}`}>
                    {xepLoai(kyGanNhat.gpaKy)}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground text-center">
                  {kyGanNhat.monHoc.length} môn · {kyGanNhat.tongTinChi} tín chỉ
                </div>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {kyGanNhat.monHoc.slice(0, 5).map((m) => (
                    <div key={m.maMon} className="flex justify-between items-center text-xs py-1 border-b">
                      <span className="text-muted-foreground truncate max-w-[120px]">{m.maMon}</span>
                      <Badge variant="outline" className="text-xs">
                        {m.diemGPA.toFixed(1)}
                      </Badge>
                    </div>
                  ))}
                  {kyGanNhat.monHoc.length > 5 && (
                    <p className="text-xs text-center text-muted-foreground pt-1">
                      +{kyGanNhat.monHoc.length - 5} môn khác
                    </p>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/dashboard/gpa">
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Nhập điểm mới</p>
                <p className="text-xs text-muted-foreground">Cập nhật kết quả học tập</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </CardContent>
          </Card>
        </Link>

        <Link href="/dashboard/target">
          <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                <Target className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Đặt mục tiêu GPA</p>
                <p className="text-xs text-muted-foreground">Tính điểm cần đạt</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
