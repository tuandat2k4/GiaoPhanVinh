const Switch = ({
  checked,
  onChange,
  label,
  desc,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  desc?: string;
}) => (
  <label className="flex cursor-pointer items-start gap-3">
    <button
      type="button"
      role="switch"
      onClick={() => onChange(!checked)}
      className={`mt-0.5 h-5 w-9 flex-none rounded-full border transition-colors ${
        checked
          ? "border-admin-teal bg-admin-teal"
          : "border-admin-line bg-gray-200"
      }`}
    >
      <span
        className={`block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-[18px]" : "translate-x-[3px]"
        }`}
      />
    </button>
    <span>
      <span className="block text-sm font-semibold text-admin-ink">
        {label}
      </span>
      {desc && <span className="block text-xs text-admin-muted">{desc}</span>}
    </span>
  </label>
);

export default Switch;
