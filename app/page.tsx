"use client";

import { ReactElement } from "react";
import KelasTemplate from "@/components/kelasTemplate"; // ✅ path disesuaikan dengan folder kamu
import { Home, Video, Settings } from "lucide-react";
import Link from "next/link";

export default function HomePage(): ReactElement {
  const menuList = [
    {
      id: "dashboard",
      icon: <Home size={18} />,
      label: "Dashboard",
      path: "/",
    },
    {
      id: "videos",
      icon: <Video size={18} />,
      label: "Video List",
      path: "/videos",
    },
    {
      id: "settings",
      icon: <Settings size={18} />,
      label: "Settings",
      path: "/settings",
    },
  ];

  const title = "Dashboard";

  return (
    <KelasTemplate menuList={menuList} title={title} id="dashboard">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-gray-800">Selamat Datang 👋</h1>
        <p className="text-gray-600">
          Ini adalah halaman utama dashboard kamu. Gunakan menu di sisi kiri untuk
          menjelajahi halaman lain seperti daftar video dan pengaturan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <Link
            href="/videos"
            className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition-all duration-200"
          >
            <h2 className="font-semibold text-lg text-blue-600 mb-2">Video List</h2>
            <p className="text-gray-500 text-sm">Lihat dan kelola daftar video kamu.</p>
          </Link>

          <Link
            href="/settings"
            className="p-6 bg-white rounded-2xl shadow hover:shadow-md transition-all duration-200"
          >
            <h2 className="font-semibold text-lg text-blue-600 mb-2">Settings</h2>
            <p className="text-gray-500 text-sm">Atur preferensi dashboard kamu.</p>
          </Link>

          <div className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl shadow">
            <h2 className="font-semibold text-lg mb-2">Statistik Singkat</h2>
            <p className="text-sm opacity-90">Lihat insight terbaru tentang aktivitasmu.</p>
          </div>
        </div>
      </div>
    </KelasTemplate>
  );
}
