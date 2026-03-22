"use client";

import { useState, useMemo } from "react";
import { 
  Plus, Trash2, Calculator, Info, Target, 
  CheckCircle2, AlertCircle, Sparkles, BookOpen 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ComponentEntry {
  id: string;
  name: string;
  weight: string;
  score: string;
}

export default function SubjectTargetPage() {
  const [subjectName, setSubjectName] = useState("");
  const [targetGrade, setTargetGrade] = useState("5.0");
  const [components, setComponents] = useState<ComponentEntry[]>([
    { id: "1", name: "Chuyên cần", weight: "10", score: "" },
    { id: "2", name: "Progress Test 1", weight: "15", score: "" },
    { id: "3", name: "Midterm", weight: "25", score: "" },
    { id: "4", name: "Final Exam", weight: "50", score: "" },
  ]);

  function addComponent() {
    setComponents(p => [...p, { id: Math.random().toString(36).slice(2), name: "", weight: "", score: "" }]);
  }

  function removeComponent(id: string) {
    if (components.length > 1) {
      setComponents(p => p.filter(c => c.id !== id));
    }
  }

  function updateComponent(id: string, field: keyof ComponentEntry, value: string) {
    setComponents(p => p.map(c => c.id === id ? { ...c, [field]: value } : c));
  }

  const analysis = useMemo(() => {
    const target = parseFloat(targetGrade) || 0;
    let totalWeight = 0;
    let currentWeightedScore = 0;
    let pendingWeight = 0;

    components.forEach(c => {
      const w = parseFloat(c.weight) || 0;
      totalWeight += w;
      if (c.score === "") {
        pendingWeight += w;
      } else {
        currentWeightedScore += (parseFloat(c.score) || 0) * (w / 100);
      }
    });

    const neededOverall = target - currentWeightedScore;
    const neededOnPending = pendingWeight > 0 ? (neededOverall / (pendingWeight / 100)) : 0;

    return {
      currentWeightedScore: Math.round(currentWeightedScore * 100) / 100,
      neededOnPending: Math.round(neededOnPending * 100) / 100,
      pendingWeight,
      totalWeight,
      isPossible: neededOnPending <= 10,
    };
  }, [components, targetGrade]);

  return (
    <div className="space-y-6 fade-in max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Mục tiêu môn học
          </h1>
          <p className="text-muted-foreground mt-1">Tính toán điểm cần đạt cho từng đầu điểm thành phần</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100 animate-pulse">
           <Sparkles className="w-5 h-5 text-blue-500" />
           <span className="text-sm font-medium text-blue-700">Trợ lý tính điểm FPT</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Cấu trúc điểm */}
        <Card className="lg:col-span-3 border-0 shadow-2xl glass animate-in overflow-hidden">
          <div className="absolute top-0 left-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-600 h-full" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-800">
              <BookOpen className="w-5 h-5 text-blue-500" />
              Cấu trúc điểm môn học
            </CardTitle>
            <CardDescription className="font-medium">Nhập các cột điểm và trọng số (%) tương ứng</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6 mb-2">
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Tên môn học</Label>
                <Input 
                  placeholder="VD: MAD101" 
                  value={subjectName} 
                  onChange={e => setSubjectName(e.target.value)}
                  className="bg-white/50 border-slate-200/50 focus:border-blue-400 focus:ring-blue-400/20 transition-all h-11"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Điểm mục tiêu (0-10)</Label>
                <Input 
                  type="number" 
                  step="0.1" 
                  value={targetGrade} 
                  onChange={e => setTargetGrade(e.target.value)}
                  className="bg-white/50 border-slate-200/50 focus:border-blue-400 focus:ring-blue-400/20 transition-all h-11 font-bold text-blue-600"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-12 gap-4 text-[10px] font-black text-slate-400 px-2 uppercase tracking-[0.2em]">
                <div className="col-span-6">Tên cột điểm</div>
                <div className="col-span-3">Trọng số</div>
                <div className="col-span-2">Điểm</div>
                <div className="col-span-1"></div>
              </div>

              <div className="space-y-3">
                {components.map((c, idx) => (
                  <div key={c.id} className="grid grid-cols-12 gap-4 items-center group slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                    <div className="col-span-6">
                      <Input 
                        placeholder="Tên cột điểm" 
                        value={c.name} 
                        onChange={e => updateComponent(c.id, "name", e.target.value)}
                        className="bg-white/40 border-slate-100 focus:bg-white transition-all"
                      />
                    </div>
                    <div className="col-span-3 relative">
                      <Input 
                        type="number" 
                        placeholder="%" 
                        value={c.weight} 
                        onChange={e => updateComponent(c.id, "weight", e.target.value)}
                        className="bg-white/40 border-slate-100 pr-8 focus:bg-white transition-all font-medium"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">%</span>
                    </div>
                    <div className="col-span-2">
                      <Input 
                        type="number" 
                        placeholder="?" 
                        value={c.score} 
                        onChange={e => updateComponent(c.id, "score", e.target.value)}
                        className="bg-white/80 border-blue-100 focus:border-blue-400 text-blue-700 font-black text-center"
                      />
                    </div>
                    <div className="col-span-1">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all rounded-full"
                        onClick={() => removeComponent(c.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="outline" className="w-full border-dashed border-2 py-8 bg-slate-50/50 hover:bg-white hover:border-blue-400 hover:text-blue-600 transition-all group rounded-2xl" onClick={addComponent}>
              <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" /> 
              <span className="font-bold uppercase tracking-widest text-xs">Thêm cột điểm mới</span>
            </Button>
          </CardContent>
        </Card>

        {/* Kết quả phân tích */}
        <div className="lg:col-span-2 space-y-6">
          <Card className={`border-0 shadow-2xl overflow-hidden text-white transition-all duration-700 slide-up delay-200 ${analysis.isPossible ? 'bg-gradient-to-br from-indigo-600 via-blue-600 to-blue-500 hover-glow' : 'bg-gradient-to-br from-orange-600 to-red-600'}`}>
            <CardContent className="p-8 relative">
              <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse" />
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-white/70 text-xs font-black uppercase tracking-widest">Trạng thái mục tiêu</p>
                  <h3 className="text-3xl font-black mt-2">
                    {analysis.isPossible ? "Khả thi ✨" : "Thách thức ⚠️"}
                  </h3>
                </div>
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md border border-white/20">
                  <Calculator className="w-6 h-6" />
                </div>
              </div>

              <div className="space-y-8">
                <div className="text-center py-8 bg-white/10 rounded-3xl backdrop-blur-md border border-white/10 shadow-inner">
                   <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Điểm cần cho {analysis.pendingWeight}% còn lại</p>
                   <p className="text-7xl font-black tracking-tighter drop-shadow-lg">
                    {analysis.neededOnPending > 0 ? analysis.neededOnPending.toFixed(2) : "0.00"}
                  </p>
                  <div className="flex justify-center gap-2 mt-4">
                    <Badge className="bg-white text-blue-700 font-black px-3 py-1 shadow-lg">HỆ 10</Badge>
                    {analysis.neededOnPending <= 4 && <Badge className="bg-emerald-400 text-white font-black px-3 py-1 shadow-lg">AN TOÀN</Badge>}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/70">
                    <span>Tiến độ tích lũy</span>
                    <span>{analysis.currentWeightedScore.toFixed(2)} / {targetGrade}</span>
                  </div>
                  <div className="h-3 bg-white/20 rounded-full overflow-hidden p-0.5 border border-white/10">
                    <div 
                      className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-1000" 
                      style={{ width: `${Math.min((analysis.currentWeightedScore / (parseFloat(targetGrade) || 10)) * 100, 100)}%` }} 
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl glass-dark text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Info className="w-4 h-4 text-blue-400" />
                Lưu ý tính toán
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className={`mt-1 p-1 rounded-full ${analysis.totalWeight === 100 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                    {analysis.totalWeight === 100 ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold">Tổng trọng số: {analysis.totalWeight}%</p>
                    <p className="text-white/60">{analysis.totalWeight === 100 ? "Trọng số đã đủ 100%." : "Tổng % phải bằng 100."}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
