"use client";

import { useEffect, useState } from "react";
import {
  FaBell,
  FaCog,
  FaFileAlt,
  FaLock,
  FaPalette,
  FaSave,
  FaUndo,
} from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import PageHeader from "@/components/admin/ui/PageHeader";
import { defaultSettings, settingsTabs } from "@/data/admin/settings.data";
import type { SettingsData } from "@/data/admin/settings.data";

import {
  AppearanceForm,
  NotifyForm,
  PostSettingsForm,
  SecurityForm,
  SiteInfoForm,
} from "./SettingsForm";

const iconMap = {
  site: FaCog,
  appearance: FaPalette,
  posts: FaFileAlt,
  notify: FaBell,
  security: FaLock,
};

const SettingsPage = () => {
  const [tab, setTab] = useState<keyof SettingsData>("site");

  // data: đang sửa | saved: đã lưu
  const [data, setData] = useState<SettingsData>({ ...defaultSettings });
  const [saved, setSaved] = useState<SettingsData>({ ...defaultSettings });
  const [toast, setToast] = useState("");

  // nhóm hiện tại có thay đổi chưa lưu
  const dirty = JSON.stringify(data[tab]) !== JSON.stringify(saved[tab]);

  // cảnh báo khi rời trang mà chưa lưu
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (JSON.stringify(data) !== JSON.stringify(saved)) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [data, saved]);

  // tự ẩn toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const update = (patch: Partial<SettingsData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  // đổi nhóm có cảnh báo nếu chưa lưu
  const changeTab = (key: keyof SettingsData) => {
    if (
      dirty &&
      !window.confirm("Bạn có thay đổi chưa lưu. Chuyển nhóm khác?")
    ) {
      return;
    }
    setTab(key);
  };

  // hủy thay đổi: khôi phục nhóm hiện tại về dữ liệu đã lưu
  const cancel = () => {
    setData((prev) => ({ ...prev, [tab]: saved[tab] }));
    setToast("Đã hủy thay đổi.");
  };

  // lưu cài đặt
  const save = () => {
    setSaved({ ...data });
    setToast("Lưu cài đặt thành công.");
  };

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Cài đặt"]} />

      <PageHeader
        icon={<FaCog />}
        title="Cài đặt hệ thống"
        desc="Quản lý thông tin website và cấu hình hoạt động của CMS."
      />

      {/* toast */}
      {toast && (
        <p className="mb-4 rounded-lg border border-teal-100 bg-admin-teal-soft px-4 py-2.5 text-sm font-semibold text-admin-teal-dark">
          {toast}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
        {/* ============ MENU NHÓM ============ */}
        <Card className="p-2">
          {settingsTabs.map((t) => {
            const Icon = iconMap[t.key];
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => changeTab(t.key)}
                className={
                  "flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left " +
                  (active ? "bg-admin-teal-soft" : "hover:bg-admin-bg")
                }
              >
                <span
                  className={
                    "mt-0.5 text-lg " +
                    (active ? "text-admin-teal" : "text-gray-400")
                  }
                >
                  <Icon />
                </span>
                <span className="min-w-0">
                  <span
                    className={
                      "block text-sm font-semibold " +
                      (active ? "text-admin-teal-dark" : "text-gray-700")
                    }
                  >
                    {t.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-admin-muted">
                    {t.desc}
                  </span>
                </span>
              </button>
            );
          })}
        </Card>

        {/* ============ NỘI DUNG ============ */}
        <div>
          <Card className="mb-4 p-5">
            <h2 className="m-0 text-base font-bold text-admin-ink">
              {settingsTabs.find((t) => t.key === tab)?.label}
            </h2>
            <p className="mt-1 mb-0 text-xs text-admin-muted">
              {settingsTabs.find((t) => t.key === tab)?.desc}
            </p>
          </Card>

          {tab === "site" && (
            <SiteInfoForm
              data={data.site}
              onChange={(patch) => update({ site: { ...data.site, ...patch } })}
            />
          )}

          {tab === "appearance" && (
            <AppearanceForm
              data={data.appearance}
              onChange={(patch) =>
                update({ appearance: { ...data.appearance, ...patch } })
              }
            />
          )}

          {tab === "posts" && (
            <PostSettingsForm
              data={data.posts}
              onChange={(patch) =>
                update({ posts: { ...data.posts, ...patch } })
              }
            />
          )}

          {tab === "notify" && (
            <NotifyForm
              data={data.notify}
              onChange={(patch) =>
                update({ notify: { ...data.notify, ...patch } })
              }
            />
          )}

          {tab === "security" && (
            <SecurityForm
              data={data.security}
              onChange={(patch) =>
                update({ security: { ...data.security, ...patch } })
              }
            />
          )}

          {/* ============ NÚT LƯU / HỦY ============ */}
          <Card className="mt-4 flex flex-wrap items-center justify-between gap-2 p-4">
            <span className="text-xs text-admin-muted">
              {dirty ? "Bạn có thay đổi chưa lưu." : "Không có thay đổi nào."}
            </span>

            <div className="flex gap-2">
              <Button variant="default" onClick={cancel} disabled={!dirty}>
                <FaUndo /> Hủy thay đổi
              </Button>
              <Button onClick={save} disabled={!dirty}>
                <FaSave /> Lưu cài đặt
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default SettingsPage;
