type Option = { value: string; label: string };

const Select = ({
  value,
  onChange,
  options,
  placeholder,
  disabled,
  invalid,
  className = "",
  id,
}: {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  id?: string;
}) => {
  const field =
    "h-10 w-full rounded-lg border bg-white px-3 text-sm text-admin-ink outline-none focus:border-admin-teal " +
    (invalid ? "border-red-400" : "border-admin-line ") +
    className;

  return (
    <select
      id={id}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className={field}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
};

export default Select;
