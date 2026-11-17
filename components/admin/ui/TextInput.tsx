const base =
  "w-full rounded-lg border bg-white px-3 text-sm text-admin-ink placeholder:text-gray-400 transition-colors !outline-none !ring-0 !shadow-none focus:!outline-none focus:!ring-0 focus:!shadow-none";

type Props = {
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  maxLength?: number;
  rows?: number;
  invalid?: boolean;
  className?: string;
  id?: string;
};

const TextInput = ({
  value,
  onChange,
  type = "text",
  placeholder,
  maxLength,
  rows,
  invalid,
  className = "",
  id,
}: Props) => {
  const field = `${base} ${
    invalid ? "border-red-400" : "border-admin-line"
  } ${className}`;

  return (
    <div>
      {rows ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${field} py-2.5 resize-y focus:!border-admin-line`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={`${field} h-10 focus:!border-admin-line`}
        />
      )}

      {maxLength && (
        <p className="mt-1 text-right text-[11px] text-admin-muted">
          {value.length}/{maxLength}
        </p>
      )}
    </div>
  );
};

export default TextInput;
