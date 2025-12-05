"use client";
import { ReactNode, useState } from "react";
import Image from "next/image";
import MenuItem from "./menuItem";
import Profile from "../../public/profile.png";

type MenuType = {
  id: string;
  icon: ReactNode;
  path: string;
  label: string;
};

type KelasProp = {
  children: ReactNode;
  id: string;
  title: string;
  menuList: MenuType[];
};

const Sidebar = ({ children, id, title, menuList }: KelasProp) => {
  const [isShow, setIsShow] = useState(false);

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-blue-600 text-white shadow-md">
        <div className="flex gap-2">
          <button onClick={() => setIsShow(true)}>☰</button>
          <h1 className="font-bold text-xl">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Image src={Profile} alt="Profile" width={40} height={40} className="rounded-full" />
          <span>Guru</span>
        </div>
      </header>

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full bg-white w-64 p-4 shadow-lg transform ${isShow ? "translate-x-0" : "-translate-x-full"} transition-transform`}>
        <button className="mb-4 text-red-600 font-bold" onClick={() => setIsShow(false)}>Tutup ✕</button>
        {menuList.map((menu, index) => (
          <MenuItem key={index} icon={menu.icon} label={menu.label} path={menu.path} active={menu.id === id} />
        ))}
      </div>

      {/* Konten */}
      <main className="p-6">{children}</main>
    </div>
  );
};

export default Sidebar;
