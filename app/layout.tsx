import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GPA Calculator – FPT University",
  description: "Hệ thống tính GPA đại học, phân tích và dự đoán kết quả học tập",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "GPA Calc",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className={inter.className}>
        <div className="aurora">
          <div className="aurora-blob bg-blue-200 top-[-10%] left-[-10%]" />
          <div className="aurora-blob bg-purple-200 bottom-[-10%] right-[-10%] [animation-delay:-5s]" />
          <div className="aurora-blob bg-indigo-200 top-[40%] right-[20%] [animation-delay:-10s]" />
        </div>
        {children}
      </body>
    </html>
  );
}
