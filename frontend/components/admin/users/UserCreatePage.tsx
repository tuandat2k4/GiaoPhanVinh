"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft, FaPlus } from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import PageHeader from "@/components/admin/ui/PageHeader";
import { addUser, users } from "@/data/admin/users.data";
import type { User } from "@/data/admin/users.data";

import UserForm from "./UserForm";
import type { UserFormData } from "./UserForm";

const today = () => new Date().toLocaleDateString("vi-VN");

const UserCreatePage = () => {
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  const save = (data: UserFormData) => {
    const newUser: User = {
      id: Math.max(0, ...users.map((u) => u.id)) + 1,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      status: data.status,
      avatar: data.avatar,
      createdAt: today(),
      lastLogin: "Chưa đăng nhập",
    };

    addUser(newUser);
    setSaved(true);
    setTimeout(() => router.push("/admin/users"), 1200);
  };

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Người dùng", "Thêm người dùng"]} />

      <PageHeader
        icon={<FaPlus />}
        title="Thêm người dùng"
        desc="Tạo tài khoản mới cho người dùng hệ thống CMS Giáo phận Vinh."
        action={
          <Button href="/admin/users" variant="default">
            <FaArrowLeft /> Quay lại
          </Button>
        }
      />

      {saved && (
        <p className="mb-4 rounded-lg border border-teal-100 bg-admin-teal-soft px-4 py-2.5 text-sm font-semibold text-admin-teal-dark">
          Đã tạo người dùng thành công. Đang quay lại danh sách người dùng...
        </p>
      )}

      <UserForm
        mode="create"
        onSubmit={save}
        onCancel={() => router.push("/admin/users")}
      />
    </>
  );
};

export default UserCreatePage;
