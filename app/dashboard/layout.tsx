"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard, BookOpen,
  Target, MessageCircle, LogOut, Menu, X, ChevronRight, Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { layThongTinSV, xoaTatCa } from "@/lib/storage";
import { ThongTinSinhVien } from "@/types";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Tổng quan", icon: LayoutDashboard },
  { href: "/dashboard/gpa", label: "Nhập điểm", icon: BookOpen },
  { href: "/dashboard/target", label: "Mục tiêu GPA", icon: Target },
  { href: "/dashboard/subject-target", label: "Mục tiêu môn", icon: Award },
  { href: "/dashboard/assistant", label: "Chat AI", icon: MessageCircle },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sv, setSV] = useState<ThongTinSinhVien | null>(null);
  const [menuMo, setMenuMo] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const info = layThongTinSV();
    if (!layThongTinSV()) {
      router.replace("/login");
      return;
    }
    setSV(info);
  }, [router]);

  function handleLogout() {
    xoaTatCa();
    router.push("/");
  }

  function getInitials(name: string) {
    return name.split(" ").slice(-2).map((n) => n[0]).join("").toUpperCase();
  }

  if (!mounted) {
    return <div className="min-h-screen bg-gray-50" />;
  }

  if (!sv) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex w-64 bg-white border-r flex-col">
        {/* Logo */}
        <div className="p-6 border-b">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="GPA Calculator"
              width={36}
              height={36}
              className="rounded-lg"
            />
            <div>
              <p className="font-bold text-sm">GPA Calculator</p>
              <p className="text-xs text-muted-foreground">FPT University</p>
            </div>
          </div>
        </div>

        {/* Thông tin SV */}
        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-sm">
              {getInitials(sv.hoTen)}
            </div>
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{sv.hoTen}</p>
              <p className="text-xs text-muted-foreground">{sv.maSV}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {active && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* Đăng xuất */}
        <div className="p-4 border-t">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Đăng xuất
          </Button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {menuMo && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMenuMo(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`fixed left-0 top-0 bottom-0 w-72 bg-white z-50 flex flex-col transform transition-transform lg:hidden ${
          menuMo ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="GPA Calculator"
              width={32}
              height={32}
              className="rounded-lg"
            />
            <span className="font-bold">GPA Calculator</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setMenuMo(false)}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-sm">
              {getInitials(sv.hoTen)}
            </div>
            <div>
              <p className="font-medium text-sm">{sv.hoTen}</p>
              <p className="text-xs text-muted-foreground">{sv.maSV}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active ? "bg-primary text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => setMenuMo(false)}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Đăng xuất
          </Button>
        </div>
      </aside>

      {/* Nội dung chính */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar mobile */}
        <header className="lg:hidden bg-white border-b px-4 h-14 flex items-center justify-between sticky top-0 z-30">
          <Button variant="ghost" size="icon" onClick={() => setMenuMo(true)}>
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="GPA Calculator"
              width={24}
              height={24}
              className="rounded-md"
            />
            <span className="font-bold text-sm">GPA Calculator</span>
          </div>
          <div className="w-9 h-9 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-xs">
            {getInitials(sv.hoTen)}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
