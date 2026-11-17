"use client";

export type BulkAction = {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  danger?: boolean;
};

const BulkActionBar = ({
  count,
  unit,
  actions,
  onClear,
  clearIcon,
}: {
  count: number;
  unit: string;
  actions: BulkAction[];
  onClear: () => void;
  clearIcon?: React.ReactNode;
}) => {
  if (count === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-teal-100 bg-admin-teal-soft px-4 py-3">
      <span className="text-sm font-semibold text-admin-teal-dark">
        Đã chọn {count} {unit}
      </span>

      {actions.map((a) => (
        <button
          key={a.label}
          type="button"
          onClick={a.onClick}
          className={
            "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold " +
            (a.danger
              ? "border-red-200 bg-white text-red-600"
              : "border-teal-200 bg-white text-admin-teal-dark")
          }
        >
          {a.icon} {a.label}
        </button>
      ))}

      <button
        type="button"
        onClick={onClear}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-admin-muted"
      >
        {clearIcon} Bỏ chọn
      </button>
    </div>
  );
};

export default BulkActionBar;
