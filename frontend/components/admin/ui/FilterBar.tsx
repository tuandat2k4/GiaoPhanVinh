"use client";

import { useState } from "react";
import { FaSearch, FaUndo } from "react-icons/fa";
import Button from "./Button";

export type FilterOption = { value: string; label: string };

export type FilterField = {
  label: string;
  kind?: "select" | "date";
  options?: FilterOption[];
  value?: string;
  onChange?: (value: string) => void;
};

const field =
  "h-10 rounded-lg border border-admin-line bg-white px-3 text-sm text-admin-ink outline-none focus:border-admin-teal";

const FilterBar = ({
  fields = [],
  placeholder = "Tìm kiếm tiêu đề...",
  title,
  desc,
  search,
  onSearch,
  onReset,
  resetLabel = "Đặt lại",
  searchFirst = false,
}: {
  fields?: FilterField[];
  placeholder?: string;
  title?: string;
  desc?: string;
  search?: string;
  onSearch?: (value: string) => void;
  onReset?: () => void;
  resetLabel?: string;
  searchFirst?: boolean;
}) => {
  const [local, setLocal] = useState("");
  const searchValue = onSearch ? (search ?? "") : local;

  const handleSearch = (value: string) => {
    setLocal(value);
    onSearch?.(value);
  };

  return (
    <div className="rounded-[10px] border border-admin-line bg-white p-3">
      {title && (
        <div className="mb-1 text-base font-bold text-admin-ink">{title}</div>
      )}
      {desc && <div className="mb-3 text-xs text-admin-muted">{desc}</div>}

      <div className="flex flex-wrap items-center gap-2">
        {fields.map((f) =>
          f.kind === "date" ? (
            <input
              key={f.label}
              type="date"
              aria-label={f.label}
              value={f.value ?? ""}
              onChange={(e) => f.onChange?.(e.target.value)}
              className={`${field} w-[150px]`}
            />
          ) : (
            <select
              key={f.label}
              aria-label={f.label}
              value={f.value ?? ""}
              onChange={(e) => f.onChange?.(e.target.value)}
              className={`${field} w-[170px]`}
            >
              {(f.options ?? []).map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ),
        )}

        <div
          className={
            "relative min-w-[240px] flex-1 " +
            (searchFirst ? "order-first" : "")
          }
        >
          <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={placeholder}
            className={`${field} w-full pl-9`}
          />
        </div>

        {onReset ? (
          <Button variant="default" onClick={onReset}>
            <FaUndo /> {resetLabel}
          </Button>
        ) : (
          <Button variant="default">Lọc</Button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
