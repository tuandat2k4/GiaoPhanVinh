"use client";

import {
  FaChevronLeft,
  FaChevronRight,
  FaRegCalendarAlt,
} from "react-icons/fa";

import { buildMonth, MONTHS, WEEK } from "@/lib/calendar";
import type { NgayLich } from "@/data/admin/calendar.data";
import { colorDot } from "@/data/admin/calendar.data";

const CalendarGrid = ({
  year,
  month,
  today,
  selectedKey,
  days,
  onSelect,
  onPrev,
  onNext,
  onToday,
}: {
  year: number;
  month: number;
  today: Date;
  selectedKey: string | null;
  days: Map<string, NgayLich>;
  onSelect: (key: string, inMonth: boolean) => void;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}) => {
  const cells = buildMonth(year, month);

  return (
    <div>
      {/* tiêu đề tháng */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-admin-line px-4 py-3">
        <span className="text-base font-bold text-admin-ink">
          {MONTHS[month]}, {year}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            title="Tháng trước"
            onClick={onPrev}
            className="grid h-8 w-8 place-items-center rounded-lg border border-admin-line bg-white text-gray-600 hover:bg-admin-bg"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={onToday}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-admin-line bg-white px-3 text-xs font-semibold text-gray-600 hover:bg-admin-bg"
          >
            <FaRegCalendarAlt /> Hôm nay
          </button>
          <button
            type="button"
            title="Tháng sau"
            onClick={onNext}
            className="grid h-8 w-8 place-items-center rounded-lg border border-admin-line bg-white text-gray-600 hover:bg-admin-bg"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* thứ trong tuần */}
      <div className="grid grid-cols-7 border-b border-admin-line bg-gray-50">
        {WEEK.map((w) => (
          <div
            key={w}
            className="border-r border-gray-100 py-2 text-center text-xs font-bold text-gray-500 last:border-r-0"
          >
            {w}
          </div>
        ))}
      </div>

      {/* các ô ngày */}
      <div className="grid grid-cols-7">
        {cells.map((c) => {
          const info = days.get(c.key);
          const picked = selectedKey === c.key;
          const isToday = c.date.toDateString() === today.toDateString();

          return (
            <button
              key={c.key}
              type="button"
              onClick={() => onSelect(c.key, c.inMonth)}
              className={
                "relative flex min-h-[62px] flex-col items-start border-r border-b border-gray-100 p-1.5 text-left " +
                (picked ? "bg-admin-teal-soft" : "bg-white hover:bg-admin-bg")
              }
            >
              <span
                className={
                  "grid h-6 w-6 place-items-center rounded-full text-xs font-bold " +
                  (picked
                    ? "bg-admin-teal text-white"
                    : isToday
                      ? "border border-admin-teal text-admin-teal"
                      : c.inMonth
                        ? "text-gray-700"
                        : "text-gray-300")
                }
              >
                {c.day}
              </span>

              {info && (
                <span className="mt-0.5 w-full text-[10px] leading-tight text-gray-500 line-clamp-2">
                  {info.name}
                </span>
              )}

              {/* dấu bậc lễ */}
              {info && info.rank !== "Ngày thường" && (
                <span
                  title={info.rank}
                  className={
                    "absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full " +
                    (info.rank === "Lễ trọng"
                      ? "bg-[#c62828]"
                      : info.rank === "Lễ kính"
                        ? "bg-[#6a1b9a]"
                        : "bg-[#d81b60]")
                  }
                />
              )}

              {/* chấm màu phụng vụ */}
              {info && (
                <span
                  title={info.color}
                  className={
                    "absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rounded-full " +
                    colorDot[info.color]
                  }
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
