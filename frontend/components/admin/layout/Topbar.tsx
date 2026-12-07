"use client";

import { FaSearch, FaBell } from "react-icons/fa";

import { useAuth } from "@/components/admin/auth/AuthProvider";

const Topbar = () => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-5 border-b border-admin-line bg-white px-8">
      
      <div className="flex items-center gap-2 h-10 w-1/2 max-w-xl rounded-lg border border-gray-100 bg-admin-bg px-3 text-gray-400">
        <FaSearch />
        <input
          type="search"
          placeholder="Tìm kiếm bài viết, chuyên mục... (Ctrl + K)"
          className="w-full bg-transparent text-sm text-admin-ink outline-none"
        />
      </div>

      
      <div className="ml-auto flex items-center gap-6">
        <button className="relative border-0 bg-transparent text-lg text-gray-600 transition-transform duration-200 hover:scale-110">
          <FaBell />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full border border-white bg-red-500" />
        </button>

        <div className="flex items-center gap-2 text-sm font-semibold text-admin-ink">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-sky-100 to-slate-300 text-xs font-extrabold text-slate-600">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span>{user.name}</span>
          <span className="text-gray-400">⌄</span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
