"use client";
import { ReactNode } from "react";
import Sidebar from "./sidebar";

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

const KelasTemplate = ({ children, id, title, menuList }: KelasProp) => {
  return (
    <div className="w-full min-h-screen bg-gray-100">
      <Sidebar menuList={menuList} title={title} id={id}>
        {children}
      </Sidebar>
    </div>
  );
};

export default KelasTemplate;
