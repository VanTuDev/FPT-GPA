"use client";

import { useRouter } from "next/navigation";
import { GraduationCap, ArrowRight, Sparkles, Target, BarChart3, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto w-full fade-in">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200 group-hover:rotate-12 transition-transform">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900">GPA.FPT</span>
        </div>
        <Button 
          variant="ghost" 
          className="font-bold text-xs uppercase tracking-widest text-slate-500 hover:text-blue-600"
          onClick={() => router.push("/login")}
        >
          Đăng nhập
        </Button>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 relative z-10 flex flex-col items-center justify-center px-6 pt-12 pb-24 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 animate-bounce slide-up">
          <Sparkles className="w-3 h-3" />
          <span>Phiên bản 2.0 đã sẵn sàng</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 mb-8 slide-up leading-[0.9]">
          Làm chủ <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-600">
            Hành trình
          </span> <br />
          Học tập.
        </h1>

        <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mb-12 slide-up delay-100">
          Hệ thống tính toán và quản lý GPA thông minh dành riêng cho sinh viên FPT. 
          Lập lộ trình, đặt mục tiêu và bứt phá kết quả ngay hôm nay.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 slide-up delay-200">
          <Button 
            size="lg" 
            className="h-16 px-10 text-lg font-black bg-blue-600 hover:bg-blue-700 shadow-2xl shadow-blue-200 rounded-2xl group transition-all"
            onClick={() => router.push("/login")}
          >
            Trải nghiệm ngay
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="h-16 px-10 text-lg font-black border-2 border-slate-200 bg-white/50 backdrop-blur-md rounded-2xl hover:bg-white hover:border-blue-400 transition-all"
          >
            Tìm hiểu thêm
          </Button>
        </div>

        {/* Features Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 w-full">
          {[
            { 
              icon: Target, 
              title: "Lập mục tiêu", 
              desc: "Tính toán chính xác điểm cần đạt để chạm mốc GPA mong muốn.",
              color: "bg-emerald-50 text-emerald-600"
            },
            { 
              icon: BarChart3, 
              title: "Phân tích môn", 
              desc: "Chia nhỏ từng đầu điểm thành phần để tối ưu kết quả học tập.",
              color: "bg-blue-50 text-blue-600"
            },
            { 
              icon: ShieldCheck, 
              title: "Offline First", 
              desc: "Dữ liệu lưu trữ an toàn ngay trên thiết bị, không lo mất mát.",
              color: "bg-indigo-50 text-indigo-600"
            }
          ].map((f, i) => (
            <Card key={i} className="border-0 shadow-xl glass hover-scale slide-up" style={{ animationDelay: `${(i+3)*100}ms` }}>
              <CardContent className="p-8 text-left">
                <div className={`w-12 h-12 ${f.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2">{f.title}</h3>
                <p className="text-sm font-medium text-slate-500 leading-relaxed">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 border-t border-slate-100 bg-white/30 backdrop-blur-md mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-black tracking-widest uppercase text-slate-400">GPA Calculator FPT</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors">ĐIỀU KHOẢN</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors">BẢO MẬT</a>
            <a href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors">LIÊN HỆ</a>
          </div>
          <p className="text-xs font-bold text-slate-300">© 2026 CREATE WITH ❤️</p>
        </div>
      </footer>
    </div>
  );
}
