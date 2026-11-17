import { Suspense } from "react";
import type { Metadata } from "next";
import CalendarPage from "@/components/admin/calendar/CalendarPage";

export const metadata: Metadata = {
  title: "Lịch phụng vụ - CMS Admin",
};

const page = () => (
  <Suspense
    fallback={
      <div className="py-20 text-center text-sm text-admin-muted">
        Đang tải lịch phụng vụ...
      </div>
    }
  >
    <CalendarPage />
  </Suspense>
);

export default page;
