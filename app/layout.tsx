import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "梁中园 | 视觉开发算法工程师",
  description:
    "梁中园的个人作品集网站 - 视觉开发算法工程师，专注于工业视觉、计算机视觉与人工智能",
  keywords: ["视觉算法", "深度学习", "YOLO", "OpenCV", "Halcon", "个人作品集"],
  authors: [{ name: "梁中园" }],
  openGraph: {
    title: "梁中园 | 视觉开发算法工程师",
    description: "专注于工业视觉、计算机视觉与人工智能算法开发",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  );
}
