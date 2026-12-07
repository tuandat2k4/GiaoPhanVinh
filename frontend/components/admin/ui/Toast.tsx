"use client";

import { useState } from "react";
import { FaCheckCircle, FaExclamationCircle, FaTimes } from "react-icons/fa";

export type ToastType = "success" | "error";

export type ToastItem = {
  id: number;
  message: string;
  type: ToastType;
};

const styles: Record<ToastType, { box: string; text: string }> = {
  success: {
    box: "border-green-200 bg-green-50",
    text: "text-[#159768]",
  },
  error: {
    box: "border-red-200 bg-red-50",
    text: "text-[#d9534f]",
  },
};

const Toast = ({
  toast,
  onClose,
}: {
  toast: ToastItem;
  onClose: (id: number) => void;
}) => {
  const style = styles[toast.type];
  const Icon = toast.type === "success" ? FaCheckCircle : FaExclamationCircle;

  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => onClose(toast.id), 200);
  };

  return (
    <div
      className={
        "flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg " +
        (closing ? "animate-toast-out" : "animate-slide-in-right") +
        " " +
        style.box
      }
    >
      <Icon className={`mt-0.5 shrink-0 ${style.text}`} />

      <p className="m-0 flex-1 text-sm font-semibold text-admin-ink">
        {toast.message}
      </p>

      <button
        type="button"
        onClick={handleClose}
        className="shrink-0 text-admin-muted transition-colors hover:text-admin-ink"
        title="Đóng"
      >
        <FaTimes />
      </button>
    </div>
  );
};

export default Toast;
