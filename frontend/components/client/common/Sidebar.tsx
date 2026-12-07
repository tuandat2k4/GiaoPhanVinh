"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import LichPhungVu from "@/components/client/chi-tiet/LichPhungVu";
import { menuItems, menuSubItem } from "@/data/client/news.data";
import tab1 from "../../../public/tab-1.webp";

export const NewsTabs = () => {
  const [active, setActive] = useState(0);
  const list = active === 0 ? menuItems : menuSubItem;

  return (
    <div>
      <div className="flex justify-around text-[#04696C] font-bold text-xs mt-5">
        {["TIN MỚI NHẤT", "XEM NHIỀU"].map((title, i) => (
          <div
            key={title}
            onClick={() => setActive(i)}
            className="w-1/2 text-center cursor-pointer"
          >
            {title}
            {active === i && <div className="w-full bg-[#04696C] h-1 mt-2" />}
          </div>
        ))}
      </div>

      <div className="p-3">
        {list.map((item) => (
          <Link
            key={item.title}
            href="/chi-tiet/van-phong-tgm"
            className="flex gap-2 mb-3 font-bold"
          >
            <div className="w-1/2 shrink-0">
              <Image
                src={item.img}
                alt={item.title}
                width={100}
                height={80}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="w-1/2 line-clamp-3 text-sm mt-1">{item.title}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const VanPhongTgm = ({ title }: { title?: string }) => (
  <div className="bg-white rounded-xl">
    <div className="text-center p-2 font-bold text-[#03606C]">
      {title || "VĂN PHÒNG TÒA GIÁM MỤC"}
    </div>
    <div className="h-0.5 bg-[#04696C]" />
    <div className="p-2">
      <div className="h-50">
        <Image
          src={tab1}
          alt="tab1"
          width={100}
          height={100}
          className="w-full h-[75%]"
        />
        <div className="text-sm line-clamp-2 text-center mt-1 font-bold">
          Diễn văn khai mạc của Đức Thánh Cha Lêô XIV: Cùng các gia đình phân
          định và loan báo Tin mừng
        </div>
      </div>
      <div className="h-75 overflow-auto scroll-smooth scrollbar-none">
        {menuSubItem.slice(0, 5).map((item) => (
          <div key={item.title} className="flex font-bold">
            <div className="w-1/3 mb-1 md:mr-2">
              <Image
                src={item.img}
                alt={item.title}
                width={105}
                height={70}
                className="rounded-xl"
              />
            </div>
            <div className="w-2/3 line-clamp-2 h-10 mt-2 text-sm">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Sidebar = () => (
  <aside className="w-full md:w-1/4 flex flex-col gap-4">
    <div className="bg-white rounded-xl">
      <NewsTabs />
    </div>
    <VanPhongTgm />
    <LichPhungVu />
  </aside>
);

export default Sidebar;
