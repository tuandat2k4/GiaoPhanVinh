"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaThLarge,
  FaFileAlt,
  FaFolderOpen,
  FaImages,
  FaCalendarAlt,
  FaChurch,
  FaUserAlt,
  FaCog,
  FaChevronDown,
  FaSignOutAlt,
} from "react-icons/fa";
import { adminNav } from "@/data/admin/navigation.data";
import { useAuth } from "@/components/admin/auth/AuthProvider";
import { roleLabel } from "@/data/admin/users.data";
import Reveal from "@/components/admin/ui/Reveal";

const iconMap = {
  dashboard: FaThLarge,
  posts: FaFileAlt,
  categories: FaFolderOpen,
  media: FaImages,
  calendar: FaCalendarAlt,
  dioceses: FaChurch,
  users: FaUserAlt,
  settings: FaCog,
};

const Sidebar = () => {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  return (
    <aside className="fixed top-0 left-0 z-50 flex h-screen w-60 flex-col border-r border-admin-line bg-white">
      
      <div className="flex flex-col items-center justify-center gap-1 border-b border-gray-100 py-6">
        <Image
          src="/logo.webp"
          alt="Logo Giáo phận Vinh"
          width={80}
          height={80}
          className="h-20 w-20 object-contain"
        />
        <span className="text-base font-extrabold text-admin-ink">
          GIÁO PHẬN VINH
        </span>
        <span className="text-xs text-admin-muted">CMS Admin</span>
      </div>

      
      <div className="px-6 pt-5 pb-2 text-xs font-bold tracking-widest text-gray-400">
        MENU QUẢN TRỊ
      </div>

      
      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        {adminNav.map((item, index) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];

          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Reveal key={item.href} delay={index * 40}>
              <div>
              <Link
                href={item.href}
                className={
                  "my-1 flex items-center gap-3 h-11 px-3 rounded-lg font-medium no-underline " +
                  (isActive
                    ? "bg-admin-teal-soft font-bold text-admin-teal-dark"
                    : "text-gray-600 hover:bg-admin-bg")
                }
              >
                <Icon
                  className={
                    "w-5 text-center text-lg " +
                    (isActive ? "text-admin-teal" : "text-gray-500")
                  }
                />
                {item.label}
                {item.children && (
                  <FaChevronDown className="ml-auto text-xs text-gray-400" />
                )}
              </Link>

              
              {item.children && isActive && (
                <div className="mb-2 ml-9 border-l border-gray-200 pl-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block rounded-md px-2 py-2 text-sm text-gray-500 no-underline hover:text-admin-teal"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
              </div>
            </Reveal>
          );
        })}
      </nav>

      
      <div className="border-t border-admin-line">
        <div className="flex items-center gap-2 px-4 py-4">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-sky-100 to-slate-300 font-extrabold text-slate-600">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="m-0 text-sm font-bold text-admin-ink">{user.name}</p>
            <p className="m-0 text-xs text-admin-muted">
              {roleLabel[user.role]}
            </p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 border-t border-admin-line bg-white px-6 py-4 text-sm font-semibold text-gray-600 transition-colors hover:bg-admin-bg"
        >
          <FaSignOutAlt className="text-lg" />
          Đăng xuất
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
