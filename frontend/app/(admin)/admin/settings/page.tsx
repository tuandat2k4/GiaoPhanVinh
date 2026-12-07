import type { Metadata } from "next";
import SettingsPage from "@/components/admin/settings/SettingsPage";

export const metadata: Metadata = {
  title: "Cài đặt - CMS Admin",
};

const page = () => {
  return <SettingsPage />;
};

export default page;
