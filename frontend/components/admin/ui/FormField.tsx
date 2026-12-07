const FormField = ({
  label,
  required,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div>
    <label className="mb-2 flex items-center gap-1 text-xs font-bold text-admin-ink">
      {label}
      {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error ? (
      <p className="mt-1.5 text-xs text-red-500">{error}</p>
    ) : hint ? (
      <p className="mt-1.5 text-xs text-admin-muted">{hint}</p>
    ) : null}
  </div>
);

export default FormField;
