import Link from "next/link";

const Button = ({
  href,
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
  disabled = false,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "soft" | "default" | "danger";
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
}) => {
  const style = {
    primary:
      "bg-admin-teal border-admin-teal text-white hover:bg-admin-teal-dark",
    soft: "bg-admin-teal-soft border-teal-100 text-admin-teal-dark",
    default: "bg-white border-admin-line text-gray-700 hover:bg-admin-bg",
    danger: "bg-red-600 border-red-600 text-white hover:bg-red-700",
  }[variant];

  const classes =
    "inline-flex items-center gap-2 h-10 px-4 rounded-lg border text-sm font-semibold no-underline transition-all duration-200 active:scale-[0.97] " +
    style +
    " " +
    className +
    (disabled ? " cursor-not-allowed opacity-50" : "");

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
