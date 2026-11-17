"use client";

import { useEffect, useState } from "react";
import { FaBook, FaPen, FaSave, FaTimes } from "react-icons/fa";

import Badge from "@/components/admin/ui/Badge";
import Button from "@/components/admin/ui/Button";
import Card from "@/components/admin/ui/Card";
import EmptyState from "@/components/admin/ui/EmptyState";
import FormField from "@/components/admin/ui/FormField";
import Select from "@/components/admin/ui/Select";
import TextInput from "@/components/admin/ui/TextInput";
import { colors, colorDot, ranks, seasons } from "@/data/admin/calendar.data";
import type { Color, NgayLich, Rank, Season } from "@/data/admin/calendar.data";
import { vnDate, weekdayName } from "@/lib/calendar";

const rankTone = {
  "Lễ trọng": "red",
  "Lễ kính": "purple",
  "Lễ nhớ": "orange",
  "Lễ nhớ không bắt buộc": "blue",
  "Ngày thường": "gray",
} as const;

/* ---------------- chi tiết ngày ---------------- */

const CalendarDetail = ({
  date,
  day,
  onEdit,
}: {
  date: Date | null;
  day: NgayLich | null;
  onEdit: () => void;
}) => {
  if (!date)
    return (
      <Card className="p-0">
        <EmptyState
          icon={<FaBook />}
          title="Chưa chọn ngày"
          description="Chọn một ngày trên lịch để xem thông tin phụng vụ."
        />
      </Card>
    );

  const rows = day
    ? [
        { label: "Tên ngày", value: day.name },
        { label: "Bậc lễ", value: day.rank },
        { label: "Mùa phụng vụ", value: day.season },
        { label: "Màu phụng vụ", value: day.color },
        ...(day.saint ? [{ label: "Thánh / sự kiện", value: day.saint }] : []),
        ...(day.note ? [{ label: "Ghi chú", value: day.note }] : []),
      ]
    : [];

  return (
    <Card className="p-0">
      <div className="border-b border-admin-line px-4 py-3">
        <div className="text-xs font-bold tracking-wide text-gray-400">
          {weekdayName(date).toUpperCase()} · {vnDate(date)}
        </div>
        <div className="text-base font-bold text-admin-ink">
          Thông tin ngày phụng vụ
        </div>
      </div>

      {!day ? (
        <EmptyState
          icon={<FaBook />}
          title="Chưa có thông tin phụng vụ"
          description="Chưa có thông tin phụng vụ cho ngày này."
        />
      ) : (
        <div className="p-4">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge color={rankTone[day.rank]}>{day.rank}</Badge>
            <Badge color="teal">{day.season}</Badge>
            <span className="flex items-center gap-1.5 text-xs text-gray-600">
              <span className={"h-3 w-3 rounded-full " + colorDot[day.color]} />
              {day.color}
            </span>
          </div>

          <div className="mb-4 overflow-hidden rounded-lg border border-admin-line">
            {rows.map((r, i) => (
              <div
                key={r.label}
                className={
                  "flex gap-3 px-3 py-2 text-xs " +
                  (i % 2 === 0 ? "bg-admin-bg" : "bg-white")
                }
              >
                <span className="w-28 flex-none font-bold text-gray-500">
                  {r.label}
                </span>
                <span className="min-w-0 break-words text-gray-700">
                  {r.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <ReadBox title="Bài đọc I" data={day.reading1} />
            <ReadBox title="Thánh vịnh đáp ca" data={day.psalm} />
            {day.reading2 && <ReadBox title="Bài đọc II" data={day.reading2} />}
            <ReadBox title="Tin Mừng" data={day.gospel} />
          </div>

          <div className="mt-4">
            <Button variant="default" onClick={onEdit}>
              <FaPen /> Chỉnh sửa
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

const ReadBox = ({
  title,
  data,
}: {
  title: string;
  data?: { source: string; text: string };
}) => (
  <div className="rounded-lg border border-admin-line p-3">
    <div className="mb-1 flex items-center gap-2">
      <FaBook className="text-admin-teal" />
      <span className="text-sm font-bold text-admin-ink">{title}</span>
    </div>
    {data?.source && (
      <p className="m-0 text-xs font-semibold text-admin-teal-dark">
        {data.source}
      </p>
    )}
    <p className="mt-1 mb-0 text-xs leading-5 text-gray-600">
      {data?.text || "Chưa có thông tin bài đọc"}
    </p>
  </div>
);

/* ---------------- form thêm / sửa ---------------- */

type FormData = {
  date: string;
  name: string;
  rank: Rank;
  season: Season;
  color: Color;
  saint: string;
  reading1: string;
  psalm: string;
  reading2: string;
  gospel: string;
  note: string;
};

const blank: FormData = {
  date: "",
  name: "",
  rank: "Ngày thường",
  season: "Mùa Thường Niên",
  color: "Trắng",
  saint: "",
  reading1: "",
  psalm: "",
  reading2: "",
  gospel: "",
  note: "",
};

export const CalendarForm = ({
  open,
  editing,
  onClose,
  onSave,
}: {
  open: boolean;
  editing: NgayLich | null;
  onClose: () => void;
  onSave: (data: FormData) => void;
}) => {
  const [form, setForm] = useState<FormData>(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setForm(
      editing
        ? {
            date: editing.date,
            name: editing.name,
            rank: editing.rank,
            season: editing.season,
            color: editing.color,
            saint: editing.saint ?? "",
            reading1: editing.reading1?.text ?? "",
            psalm: editing.psalm?.text ?? "",
            reading2: editing.reading2?.text ?? "",
            gospel: editing.gospel?.text ?? "",
            note: editing.note ?? "",
          }
        : blank,
    );
  }, [open, editing]);

  if (!open) return null;

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const submit = () => {
    const next: Record<string, string> = {};
    if (!form.date) next.date = "Vui lòng chọn ngày phụng vụ.";
    if (!form.name.trim()) next.name = "Vui lòng nhập tên ngày lễ.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-admin-line px-5 py-3">
          <h2 className="m-0 text-base font-bold text-admin-ink">
            {editing ? "Sửa ngày phụng vụ" : "Thêm ngày lễ"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded-lg text-admin-muted hover:bg-admin-bg"
          >
            <FaTimes />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Ngày phụng vụ" required error={errors.date}>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => set("date", e.target.value)}
                  className={
                    "h-10 w-full rounded-lg border bg-white px-3 text-sm text-admin-ink outline-none focus:border-admin-teal " +
                    (errors.date ? "border-red-400" : "border-admin-line")
                  }
                />
              </FormField>

              <FormField label="Tên ngày lễ" required error={errors.name}>
                <TextInput
                  value={form.name}
                  onChange={(v) => set("name", v)}
                  placeholder="Ví dụ: Chúa Giáng Sinh"
                  invalid={!!errors.name}
                />
              </FormField>

              <FormField label="Bậc lễ">
                <Select
                  value={form.rank}
                  onChange={(v) => set("rank", v as Rank)}
                  options={ranks.map((r) => ({ value: r, label: r }))}
                />
              </FormField>

              <FormField label="Mùa phụng vụ">
                <Select
                  value={form.season}
                  onChange={(v) => set("season", v as Season)}
                  options={seasons.map((s) => ({ value: s, label: s }))}
                />
              </FormField>

              <FormField label="Màu phụng vụ">
                <Select
                  value={form.color}
                  onChange={(v) => set("color", v as Color)}
                  options={colors.map((c) => ({ value: c, label: c }))}
                />
                <p className="mt-1.5 mb-0 flex items-center gap-1.5 text-xs text-admin-muted">
                  <span
                    className={"h-3 w-3 rounded-full " + colorDot[form.color]}
                  />
                  Đang chọn: {form.color}
                </p>
              </FormField>

              <FormField label="Tên thánh / sự kiện">
                <TextInput
                  value={form.saint}
                  onChange={(v) => set("saint", v)}
                  placeholder="Không bắt buộc"
                />
              </FormField>
            </div>

            <FormField label="Bài đọc I">
              <TextInput
                value={form.reading1}
                onChange={(v) => set("reading1", v)}
                rows={3}
                placeholder="Nội dung bài đọc I..."
              />
            </FormField>

            <FormField label="Thánh vịnh đáp ca">
              <TextInput
                value={form.psalm}
                onChange={(v) => set("psalm", v)}
                rows={2}
                placeholder="Nội dung thánh vịnh..."
              />
            </FormField>

            <FormField label="Bài đọc II" hint="Không bắt buộc">
              <TextInput
                value={form.reading2}
                onChange={(v) => set("reading2", v)}
                rows={3}
                placeholder="Nội dung bài đọc II..."
              />
            </FormField>

            <FormField label="Tin Mừng">
              <TextInput
                value={form.gospel}
                onChange={(v) => set("gospel", v)}
                rows={3}
                placeholder="Tin Mừng theo Thánh..."
              />
            </FormField>

            <FormField label="Ghi chú">
              <TextInput
                value={form.note}
                onChange={(v) => set("note", v)}
                rows={2}
                placeholder="Thông tin bổ sung..."
              />
            </FormField>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-admin-line px-5 py-3">
          <Button variant="default" onClick={onClose}>
            Hủy
          </Button>
          <Button onClick={submit}>
            <FaSave /> Lưu thông tin
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CalendarDetail;
