"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import main1 from "../../../public/main-1.webp";
import main2 from "../../../public/main-2.webp";
import main3 from "../../../public/main-3.webp";
import main4 from "../../../public/main-4.webp";
import main5 from "../../../public/main-5.webp";
import left from "../../../public/chevron-left.svg";
import right from "../../../public/chevron-right.svg";

import { menuItems, menuSubItem } from "@/data/client/news.data";

const news = [
  {
    title:
      "Giáo xứ Song Ngọc : Đức Cha Phụ tá Phêrô Nguyễn Văn Viên chủ sự thánh lễ ban bí tích Thêm sức trong Tuần chầu lượt",
    img: main1,
    href: "/chi-tiet/giao-xu-song-ngoc-them-suc",
  },
  {
    title: "Kỳ tập huấn Giáo lý viên Giáo hạt Quy Hậu",
    img: main2,
    href: "/chi-tiet/tap-huan-giao-ly-vien-quy-hau",
  },
  {
    title:
      "Hội thảo di sản văn hóa - Cung hiến đền thánh Đức Mẹ Núi Cúi - Nhịp sống Giáo hội Việt Nam số 96",
    img: main3,
    href: "/chi-tiet/hoi-thao-di-san-van-hoa",
  },
  {
    title:
      "Thánh lễ đặt viên đá góc xây dựng Nhà thờ Giáo họ độc lập Con Cuông",
    img: main4,
    href: "/chi-tiet/dat-vien-da-goc-con-cuong",
  },
  {
    title: "Thánh lễ tạ ơn và công bố thành lập Giáo xứ Hậu Hòa",
    img: main5,
    href: "/chi-tiet/thanh-le-hau-hoa",
  },
];

const Sub = () => {
  const [activeNew, setActiveNew] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="flex flex-col md:flex-row mt-4 gap-4">
      {/* left */}
      <div className="w-full md:w-3/4 h-auto md:h-145 bg-white mt-[10px] rounded-xl relative">
        <div className="relative md:absolute md:inset-0 w-full h-[220px] md:h-[550px]">
          <Image
            src={news[activeNew].img}
            alt={news[activeNew].title}
            width={880}
            height={100}
            className="absolute inset-0 rounded-xl w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-10 hidden md:flex items-center justify-between px-1 md:px-0">
            <button
              type="button"
              onClick={() =>
                setActiveNew((prev) =>
                  prev === 0 ? news.length - 1 : prev - 1,
                )
              }
              className="hover:cursor-pointer size-9 md:size-15 bg-gray-300/80 p-2 rounded-2xl flex items-center justify-center shrink-0"
            >
              <Image
                src={left}
                alt="left"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveNew((prev) =>
                  prev === news.length - 1 ? 0 : prev + 1,
                )
              }
              className="hover:cursor-pointer size-9 md:size-15 bg-gray-300/80 p-2 rounded-2xl flex items-center justify-center shrink-0"
            >
              <Image
                src={right}
                alt="right"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </button>
          </div>

          {/* tiêu đề phủ trên ảnh - mobile */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white px-3 py-2 md:hidden">
            <div className="text-xs line-clamp-2">{news[activeNew].title}</div>
          </div>
        </div>

        {/* dots - mobile */}
        <div className="flex justify-center gap-2 py-2 md:hidden">
          {news.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveNew(index)}
              className={`w-2 h-2 rounded-full ${
                activeNew === index ? "bg-[#04696C]" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        <div className="hidden md:flex justify-between relative md:mt-130 bg-white p-1 gap-1">
          {news.map((item, index) => (
            <div key={item.title} className="contents">
              <Link
                href={item.href}
                onMouseEnter={() => setActiveNew(index)}
                className={`w-50 line-clamp-2 text-[12px] cursor-pointer
                    ${activeNew === index ? "text-[#035456] font-bold" : ""}
                  `}
              >
                {item.title}
                {activeNew === index && (
                  <div className="w-full bg-[#04696C] h-1"></div>
                )}
              </Link>
              {index < news.length - 1 && (
                <div className="h-10 w-0.5 bg-black" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* right */}
      <div className="z-49 w-full md:w-1/4 h-[420px] md:h-145 bg-white mt-[10px] rounded-xl hover:cursor-pointer overflow-auto scroll-smooth">
        {/* tiêu đề tab */}
        <div className="flex justify-around p-4 gap-4 text-[#04696C] font-bold sticky top-0 z-50 bg-white">
          {["Tin mới nhất", "Xem nhiều"].map((title, index) => (
            <div
              key={title}
              onMouseEnter={() => setActiveTab(index)}
              onClick={() => setActiveTab(index)}
              className="w-1/2 text-center"
            >
              {title}
              {activeTab === index && (
                <div className="w-full bg-[#04696C] h-1 mt-3"></div>
              )}
            </div>
          ))}
        </div>

        {/* nội dung tab */}
        <div className="p-4 mt-[-10px]">
          {(activeTab === 0 ? menuItems : menuSubItem).map((item) => (
            <div key={item.title} className="flex gap-2 mb-3 font-bold">
              <div className="w-1/3 md:w-1/2 shrink-0">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={100}
                  height={80}
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <div className="w-2/3 md:w-1/2 line-clamp-3 md:line-clamp-2 text-sm md:mt-1 md:ml-[5px]">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sub;
