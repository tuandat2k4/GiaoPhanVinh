"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type Props = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  invalid?: boolean;
};

const PasswordInput = ({
  id,
  value,
  onChange,
  onBlur,
  placeholder,
  invalid,
}: Props) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete="current-password"
        className={
          "h-11 w-full rounded-lg border bg-white px-3 pr-11 text-sm text-admin-ink transition-colors placeholder:text-gray-400 outline-none focus:border-admin-teal focus:ring-2 focus:ring-admin-teal/20 " +
          (invalid ? "border-red-400" : "border-admin-line")
        }
      />

      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        className="absolute top-1/2 right-3 -translate-y-1/2 text-admin-muted transition-colors hover:text-admin-ink"
      >
        {show ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
};

export default PasswordInput;
