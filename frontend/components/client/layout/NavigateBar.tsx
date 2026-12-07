"use client";
import { useEffect, useState } from "react";
import dropdown from "../../../public/chevron-down.svg";
import search from "../../../public/search.svg";
import Image from "next/image";
import Link from "next/link";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

import { categoriesApi } from "@/api/categories";
import { buildNavigation, type NavItem } from "@/data/client/navigation.data";
import { diocesesApi } from "@/api/dioceses";

const NavigateBar = () => {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState("");
  const [navigation, setNavigation] = useState<NavItem[]>([]);

  useEffect(() => {
    Promise.all([categoriesApi.menu(), diocesesApi.list()])
      .then(([categories, dioceses]) =>
        setNavigation(buildNavigation(categories, dioceses)),
      )
      .catch(console.error);
  }, []);

  return (
    <>
      
      <nav className="w-full hidden md:flex flex-row gap-3 items-center bg-[#04696C] text-white font-bold text-sm pl-10 pr-10 md:sticky md:top-0 md:z-50">
        {navigation.map((item) => (
          <div key={item.href} className="relative group">
            
            <Link
              href={item.href}
              className="flex items-center gap-1 hover:cursor-pointer hover:bg-[#0aa756] hover:text-[#04696C] py-3"
            >
              {item.label}
              {item.label !== "HOME" && (
                <Image
                  src={dropdown}
                  alt="dropdown"
                  width={15}
                  height={10}
                  className="brightness-0 invert"
                />
              )}
            </Link>

            
            {item.subItems && (
              <div className="absolute left-0 top-full hidden group-hover:block bg-white text-black z-50 min-w-max text-sm">
                {item.subItems.map((subItem) => (
                  <Link
                    key={subItem.label}
                    href={subItem.href}
                    className="block hover:bg-[#0aa750] hover:text-white p-2"
                  >
                    {subItem.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

        
        <div className="bg-white rounded-xl p-0.5 text-black flex ml-auto">
          <input
            type="text"
            placeholder="Nhập nội dung cần tìm"
            className="outline-none p-1"
          />
          <Image
            src={search}
            alt="search"
            width={15}
            height={15}
            className="items-center mr-2 hover:cursor-pointer"
          />
        </div>
      </nav>

      
      <div className="md:hidden w-full bg-white text-[#04696C] sticky top-0 z-50">
        <div className="flex items-center gap-2 px-3 py-2">
          
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="hover:cursor-pointer p-1"
          >
            <FaBars size={22} />
          </button>

          
          <div className="flex-1 flex items-center bg-white border border-[#04696C] rounded-xl px-2 py-1 text-black">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="outline-none w-full bg-transparent text-sm"
            />
            <Image
              src={search}
              alt="search"
              width={15}
              height={15}
              className="hover:cursor-pointer"
            />
          </div>
        </div>
      </div>

      
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-51 animate-fade-in"
        />
      )}

      
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-[85%] bg-white z-51 flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        
        <div className="flex items-center justify-between bg-[#04696C] text-white px-4 py-4">
          <span className="font-bold">Danh Mục</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="hover:cursor-pointer"
          >
            <FaTimes size={20} />
          </button>
        </div>

        
        <div className="flex-1 overflow-y-auto">
          {navigation
            .filter((item) => item.label !== "HOME")
            .map((item) => (
              <div key={item.href} className="border-b border-gray-200">
                <div className="flex items-center justify-between px-4 py-4">
                  <span className="font-bold text-black text-base">
                    {item.label}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSubOpen(subOpen === item.href ? "" : item.href)
                    }
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 hover:cursor-pointer"
                  >
                    <FaChevronDown
                      size={14}
                      className={`text-gray-600 transition-transform ${
                        subOpen === item.href ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {subOpen === item.href && (
                  <div className="pb-2">
                    {item.subItems?.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 pl-8 pr-4 text-sm text-gray-600 hover:text-[#04696C]"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default NavigateBar;
