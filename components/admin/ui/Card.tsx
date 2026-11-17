import type { ReactNode } from "react";

const Card = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`overflow-hidden rounded-[10px] border border-admin-line bg-white shadow-[0_2px_8px_rgba(25,48,75,0.04)] ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
