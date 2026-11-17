"use client";

export type MediaTab = {
  value: string;
  label: string;
  count: number;
};

const MediaTabs = ({
  tabs,
  value,
  onChange,
}: {
  tabs: MediaTab[];
  value: string;
  onChange: (value: string) => void;
}) => (
  <div className="flex flex-wrap gap-1 border-b border-admin-line">
    {tabs.map((t) => (
      <button
        key={t.value}
        type="button"
        onClick={() => onChange(t.value)}
        className={
          "border-b-2 px-3 py-2 text-sm font-semibold transition-colors " +
          (value === t.value
            ? "border-admin-teal text-admin-teal"
            : "border-transparent text-gray-500 hover:text-admin-ink")
        }
      >
        {t.label}
        <span className="ml-1.5 text-xs font-normal text-gray-400">
          {t.count}
        </span>
      </button>
    ))}
  </div>
);

export default MediaTabs;
