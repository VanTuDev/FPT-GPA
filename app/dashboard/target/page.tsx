"use client";

import { useEffect, useState } from "react";
import {
  Target, TrendingUp, AlertTriangle, CheckCircle,
  Info, Calculator,
} from "lucide-react";
import {
  RadialBarChart, RadialBar, PolarAngleAxis,
  ResponsiveContainer, Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { layGPAData } from "@/lib/storage";
import { tinhTargetGPA, xepLoai, mauXepLoai, gpaToGrade } from "@/lib/gpa";
import { TargetGPAResult, TargetMode, GPAData } from "@/types";

const TARGET_MODE_LABEL: Record<TargetMode, string> = {
  semester_target: "Mục tiêu kỳ này",
  year_target: "Mục tiêu năm học",
  overall_target: "Mục tiêu toàn khoá",
};

export default function TrangMucTieu() {
  const [gpaData, setGpaData] = useState<GPAData | null>(null);
  const [mode, setMode] = useState<TargetMode>("overall_target");
  const [targetGPA, setTargetGPA] = useState("3.20");
  const [tinChiConLai, setTinChiConLai] = useState("60");
  const [ketQua, setKetQua] = useState<TargetGPAResult | null>(null);

  useEffect(() => {
    setGpaData(layGPAData());
  }, []);

  function tinhToan() {
    if (!gpaData) return;
    const target = parseFloat(targetGPA);
    const tcConLai = parseInt(tinChiConLai);
    if (isNaN(target) || isNaN(tcConLai) || target < 0 || target > 4) return;

    const result = tinhTargetGPA(
      target,
      gpaData.gpaTichLuy,
      gpaData.tongTinChiTichLuy,
      tcConLai
    );
    setKetQua(result);
  }

  const gpaTL = gpaData?.gpaTichLuy ?? 0;
  const tongTC = gpaData?.tongTinChiTichLuy ?? 0;

  // Dữ liệu radial chart
  const chartData = ketQua
    ? [
        {
          name: "GPA cần đạt",
          value: Math.min((ketQua.gpaCanDat / 4) * 100, 100),
          fill: ketQua.khaDi ? "#3b82f6" : "#ef4444",
        },
      ]
    : [];

  return (
    <div className="space-y-6 fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Mục tiêu GPA</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Tính điểm cần đạt để đạt mục tiêu.
        </p>
      </div>

      <div className="space-y-4">
          {/* GPA hiện tại */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Card className="border-0 shadow-md bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <CardContent className="p-4">
                <p className="text-blue-100 text-xs mb-1">GPA tích lũy</p>
                <p className="text-3xl font-bold">{gpaTL.toFixed(2)}</p>
                <p className="text-blue-200 text-xs mt-0.5">{xepLoai(gpaTL)}</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md">
              <CardContent className="p-4">
                <p className="text-muted-foreground text-xs mb-1">Tín chỉ đã học</p>
                <p className="text-3xl font-bold">{tongTC}</p>
                <p className="text-muted-foreground text-xs mt-0.5">tín chỉ</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-md col-span-2 sm:col-span-1">
              <CardContent className="p-4">
                <p className="text-muted-foreground text-xs mb-1">Số kỳ đã học</p>
                <p className="text-3xl font-bold">{gpaData?.cacKy.length ?? 0}</p>
                <p className="text-muted-foreground text-xs mt-0.5">kỳ học</p>
              </CardContent>
            </Card>
          </div>

          {/* Form nhập mục tiêu */}
          <Card className="border-0 shadow-md">
            <CardHeader className="pb-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                Cài đặt mục tiêu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Mode */}
              <div className="space-y-1.5">
                <Label>Loại mục tiêu</Label>
                <Select value={mode} onValueChange={(v) => setMode(v as TargetMode)}>
                  <SelectTrigger className="bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(TARGET_MODE_LABEL) as TargetMode[]).map((m) => (
                      <SelectItem key={m} value={m}>
                        {TARGET_MODE_LABEL[m]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Target GPA */}
              <div className="space-y-1.5">
                <Label>GPA mục tiêu</Label>
                <div className="flex gap-2">
                  {[2.5, 3.0, 3.2, 3.6, 4.0].map((v) => (
                    <button
                      key={v}
                      onClick={() => setTargetGPA(v.toFixed(1))}
                      className={`flex-1 py-1.5 text-xs rounded-md border transition-colors ${
                        parseFloat(targetGPA) === v
                          ? "bg-primary text-white border-primary"
                          : "bg-white hover:bg-gray-50"
                      }`}
                    >
                      {v.toFixed(1)}
                    </button>
                  ))}
                </div>
                <Input
                  type="number"
                  min={0}
                  max={4}
                  step={0.1}
                  value={targetGPA}
                  onChange={(e) => setTargetGPA(e.target.value)}
                  placeholder="VD: 3.20"
                />
              </div>

              {/* Tín chỉ còn lại */}
              <div className="space-y-1.5">
                <Label>
                  Số tín chỉ còn lại{" "}
                  <span className="text-xs text-muted-foreground">(chương trình)</span>
                </Label>
                <Input
                  type="number"
                  min={1}
                  max={200}
                  value={tinChiConLai}
                  onChange={(e) => setTinChiConLai(e.target.value)}
                  placeholder="VD: 60"
                />
              </div>

              <Button className="w-full" onClick={tinhToan}>
                <Calculator className="w-4 h-4 mr-2" />
                Tính toán
              </Button>
            </CardContent>
          </Card>

          {/* Kết quả */}
          {ketQua && (
            <div className="space-y-4 fade-in">
              {/* Banner kết quả */}
              <div
                className={`flex items-start gap-3 p-4 rounded-xl border ${
                  ketQua.khaDi
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-red-50 border-red-200 text-red-800"
                }`}
              >
                {ketQua.khaDi ? (
                  <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                )}
                <div>
                  <p className="font-semibold">
                    {ketQua.khaDi ? "Mục tiêu khả thi! 🎉" : "Mục tiêu rất thách thức ⚠️"}
                  </p>
                  <p className="text-sm mt-0.5">
                    {ketQua.khaDi
                      ? `Bạn cần đạt GPA ${ketQua.gpaCanDat.toFixed(2)} cho ${ketQua.tinChiConLai} tín chỉ còn lại`
                      : `GPA cần đạt (${ketQua.gpaCanDat.toFixed(2)}) vượt quá 4.0 – hãy điều chỉnh mục tiêu`}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Radial chart */}
                <Card className="border-0 shadow-md">
                  <CardHeader className="pb-0">
                    <CardTitle className="text-sm">GPA cần đạt</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center">
                    <div className="h-40 w-full">
                      <ResponsiveContainer>
                        <RadialBarChart
                          innerRadius="60%"
                          outerRadius="100%"
                          data={chartData}
                          startAngle={180}
                          endAngle={0}
                        >
                          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                          <RadialBar dataKey="value" cornerRadius={8} background />
                          <Tooltip
                            formatter={(v: number) => [`${((v / 100) * 4).toFixed(2)}`, "GPA"]}
                          />
                        </RadialBarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="text-center -mt-4">
                      <p className={`text-4xl font-bold ${ketQua.khaDi ? "text-primary" : "text-red-500"}`}>
                        {Math.min(ketQua.gpaCanDat, 4).toFixed(2)}
                      </p>
                      <p className="text-sm text-muted-foreground">/ 4.00</p>
                      <Badge className="mt-1">
                        {gpaToGrade(ketQua.gpaCanDat)} hoặc cao hơn
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Chi tiết */}
                <Card className="border-0 shadow-md">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Phân tích chi tiết</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { label: "GPA hiện tại", value: ketQua.gpaTichLuyHienTai.toFixed(2) },
                      { label: "GPA mục tiêu", value: ketQua.targetGPA.toFixed(2) },
                      { label: "Tín chỉ đã tích lũy", value: `${ketQua.tinChiTichLuyHienTai} TC` },
                      { label: "Tín chỉ còn lại", value: `${ketQua.tinChiConLai} TC` },
                      { label: "Điểm cần đạt thêm", value: ketQua.diemCanDat.toFixed(2) },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between items-center text-sm py-1 border-b last:border-0">
                        <span className="text-muted-foreground">{label}</span>
                        <span className="font-semibold">{value}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Best / Worst / Projected */}
              <Card className="border-0 shadow-md">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Dự báo GPA
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Dựa trên các kịch bản khác nhau
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      label: "Tốt nhất (toàn A)",
                      value: ketQua.bestCaseGPA,
                      color: "bg-emerald-500",
                      textColor: "text-emerald-600",
                    },
                    {
                      label: "Dự kiến (giữ nguyên tốc độ)",
                      value: ketQua.projectedGPA,
                      color: "bg-blue-500",
                      textColor: "text-blue-600",
                    },
                    {
                      label: "Xấu nhất (toàn F)",
                      value: ketQua.worstCaseGPA,
                      color: "bg-red-400",
                      textColor: "text-red-500",
                    },
                  ].map(({ label, value, color, textColor }) => (
                    <div key={label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{label}</span>
                        <span className={`font-bold ${textColor}`}>{value.toFixed(2)}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${color} rounded-full transition-all duration-700`}
                          style={{ width: `${(value / 4) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}

                  {/* So sánh với mục tiêu */}
                  <div className="pt-2 mt-2 border-t">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Info className="w-3.5 h-3.5" />
                      <span>Đường mục tiêu: GPA {parseFloat(targetGPA).toFixed(2)}</span>
                    </div>
                    <Progress
                      value={(parseFloat(targetGPA) / 4) * 100}
                      className="h-1.5 mt-1.5"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
    </div>
  );
}
