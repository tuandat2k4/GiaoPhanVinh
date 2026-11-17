"use client";

import { useMemo, useState } from "react";
import {
  FaCalendarAlt,
  FaPlus,
  FaRegCalendarAlt,
  FaSearch,
} from "react-icons/fa";

import Breadcrumbs from "@/components/admin/ui/Breadcrumbs";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import EmptyState from "@/components/admin/ui/EmptyState";
import FilterBar from "@/components/admin/ui/FilterBar";
import PageHeader from "@/components/admin/ui/PageHeader";
import StatCard from "@/components/admin/ui/StatCard";
import {
  colors,
  colorDot,
  lichDays,
  lichStats,
  ranks,
  seasons,
} from "@/data/admin/calendar.data";
import type { NgayLich } from "@/data/admin/calendar.data";
import { keyOf, MONTHS } from "@/lib/calendar";

import CalendarDetail, { CalendarForm } from "./CalendarDetail";
import CalendarGrid from "./CalendarGrid";

const CalendarPage = () => {
  const today = useMemo(() => new Date(), []);

  const [days, setDays] = useState<NgayLich[]>(lichDays);
  const [view, setView] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  });
  const [selected, setSelected] = useState<Date | null>(null);

  const [search, setSearch] = useState("");
  const [season, setSeason] = useState("");
  const [rank, setRank] = useState("");
  const [color, setColor] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<NgayLich | null>(null);

  const dayMap = useMemo(() => new Map(days.map((d) => [d.date, d])), [days]);
  const selectedDay = selected ? (dayMap.get(keyOf(selected)) ?? null) : null;

  /* lọc */
  const filtered = useMemo(
    () =>
      days.filter((d) => {
        const q = search.trim().toLowerCase();
        if (q) {
          const text = `${d.name} ${d.saint ?? ""}`.toLowerCase();
          if (!text.includes(q)) return false;
        }
        if (season && d.season !== season) return false;
        if (rank && d.rank !== rank) return false;
        if (color && d.color !== color) return false;
        return true;
      }),
    [days, search, season, rank, color],
  );

  const hasFilter =
    search !== "" || season !== "" || rank !== "" || color !== "";

  /* hành động */
  const reset = () => {
    setSearch("");
    setSeason("");
    setRank("");
    setColor("");
  };

  const shiftMonth = (delta: number) =>
    setView((v) => {
      const d = new Date(v.year, v.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });

  const goToday = () => {
    setView({ year: today.getFullYear(), month: today.getMonth() });
    setSelected(today);
  };

  const pickDay = (key: string, inMonth: boolean) => {
    const [y, m, d] = key.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    if (!inMonth) setView({ year: y, month: m - 1 });
    setSelected(date);
  };

  const save = (form: {
    date: string;
    name: string;
    rank: NgayLich["rank"];
    season: NgayLich["season"];
    color: NgayLich["color"];
    saint: string;
    reading1: string;
    psalm: string;
    reading2: string;
    gospel: string;
    note: string;
  }) => {
    const old = days.find((d) => d.date === form.date);

    const item: NgayLich = {
      date: form.date,
      name: form.name.trim(),
      rank: form.rank,
      season: form.season,
      color: form.color,
      ...(form.saint.trim() ? { saint: form.saint.trim() } : {}),
      ...(form.note.trim() ? { note: form.note.trim() } : {}),
      ...(form.reading1.trim()
        ? {
            reading1: {
              source: old?.reading1?.source ?? "",
              text: form.reading1.trim(),
            },
          }
        : {}),
      ...(form.psalm.trim()
        ? {
            psalm: {
              source: old?.psalm?.source ?? "",
              text: form.psalm.trim(),
            },
          }
        : {}),
      ...(form.reading2.trim()
        ? {
            reading2: {
              source: old?.reading2?.source ?? "",
              text: form.reading2.trim(),
            },
          }
        : {}),
      ...(form.gospel.trim()
        ? {
            gospel: {
              source: old?.gospel?.source ?? "",
              text: form.gospel.trim(),
            },
          }
        : {}),
    };

    setDays((prev) =>
      prev.some((d) => d.date === item.date)
        ? prev.map((d) => (d.date === item.date ? item : d))
        : [...prev, item].sort((a, b) => a.date.localeCompare(b.date)),
    );

    const [y, m, dd] = item.date.split("-").map(Number);
    setView({ year: y, month: m - 1 });
    setSelected(new Date(y, m - 1, dd));
  };

  return (
    <>
      <Breadcrumbs items={["Trang chủ", "Lịch phụng vụ"]} />

      <PageHeader
        icon={<FaCalendarAlt />}
        title="Lịch phụng vụ"
        desc="Quản lý lịch phụng vụ, ngày lễ và các bài đọc trong năm phụng vụ."
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="default" onClick={goToday}>
              <FaRegCalendarAlt /> Hôm nay
            </Button>
            <Button
              onClick={() => {
                setEditing(null);
                setFormOpen(true);
              }}
            >
              <FaPlus /> Thêm ngày lễ
            </Button>
          </div>
        }
      />

      {/* thống kê */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {lichStats.map((s) => (
          <StatCard
            key={s.title}
            icon={<FaCalendarAlt />}
            title={s.title}
            value={s.value}
            label={s.desc}
            color={s.color}
          />
        ))}
      </div>

      {/* tìm kiếm + lọc */}
      <div className="mt-5">
        <FilterBar
          title="Tìm kiếm và lọc ngày phụng vụ"
          placeholder="Tìm kiếm tên ngày lễ, vị thánh..."
          searchFirst
          search={search}
          onSearch={setSearch}
          onReset={reset}
          resetLabel="Đặt lại bộ lọc"
          fields={[
            {
              label: "Mùa",
              value: season,
              onChange: setSeason,
              options: [
                { value: "", label: "Tất cả mùa" },
                ...seasons.map((s) => ({ value: s, label: s })),
              ],
            },
            {
              label: "Bậc lễ",
              value: rank,
              onChange: setRank,
              options: [
                { value: "", label: "Tất cả bậc lễ" },
                ...ranks.map((r) => ({ value: r, label: r })),
              ],
            },
            {
              label: "Màu",
              value: color,
              onChange: setColor,
              options: [
                { value: "", label: "Tất cả màu" },
                ...colors.map((c) => ({ value: c, label: c })),
              ],
            },
          ]}
        />
      </div>

      {/* lịch + chi tiết */}
      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card className="p-0">
          <CalendarGrid
            year={view.year}
            month={view.month}
            today={today}
            selectedKey={selected ? keyOf(selected) : null}
            days={dayMap}
            onSelect={pickDay}
            onPrev={() => shiftMonth(-1)}
            onNext={() => shiftMonth(1)}
            onToday={goToday}
          />

          {/* chú thích */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-admin-line px-4 py-3 text-xs text-gray-600">
            {[
              { label: "Lễ trọng", cls: "bg-[#c62828]" },
              { label: "Lễ kính", cls: "bg-[#6a1b9a]" },
              { label: "Lễ nhớ", cls: "bg-[#d81b60]" },
            ].map((r) => (
              <span key={r.label} className="flex items-center gap-1.5">
                <span className={"h-2 w-2 rounded-full " + r.cls} />
                {r.label}
              </span>
            ))}

            <span className="flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-admin-teal text-[9px] font-bold text-white">
                1
              </span>
              Ngày đang chọn
            </span>

            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-gray-500">Màu:</span>
              {colors.map((c) => (
                <span key={c} className="flex items-center gap-1.5">
                  <span className={"h-2.5 w-2.5 rounded-full " + colorDot[c]} />
                  {c}
                </span>
              ))}
            </span>
          </div>
        </Card>

        <CalendarDetail
          date={selected}
          day={selectedDay}
          onEdit={() => {
            setEditing(selectedDay);
            setFormOpen(true);
          }}
        />
      </div>

      {/* kết quả lọc */}
      {hasFilter && (
        <Card className="mt-4 p-0">
          <div className="border-b border-admin-line px-4 py-3">
            <span className="text-base font-bold text-admin-ink">
              Kết quả ({filtered.length})
            </span>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={<FaSearch />}
              title="Không tìm thấy kết quả"
              description="Không có ngày phụng vụ nào khớp với bộ lọc hiện tại."
              action={
                <Button variant="default" onClick={reset}>
                  Đặt lại bộ lọc
                </Button>
              }
            />
          ) : (
            <ul className="divide-y divide-gray-100">
              {filtered.map((d) => (
                <li key={d.date}>
                  <button
                    type="button"
                    onClick={() => {
                      const [y, m, dd] = d.date.split("-").map(Number);
                      setView({ year: y, month: m - 1 });
                      setSelected(new Date(y, m - 1, dd));
                    }}
                    className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left hover:bg-admin-bg"
                  >
                    <div className="min-w-0">
                      <p className="m-0 text-sm font-bold text-gray-800">
                        {d.name}
                      </p>
                      <p className="m-0 text-xs text-gray-400">
                        {d.date} · {d.season}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-gray-500">
                      {d.rank} · {d.color}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      <CalendarForm
        open={formOpen}
        editing={editing}
        onClose={() => setFormOpen(false)}
        onSave={save}
      />
    </>
  );
};

export default CalendarPage;
