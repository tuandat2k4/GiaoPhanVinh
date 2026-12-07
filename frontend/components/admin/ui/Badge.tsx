import { tone, type Tone } from "./tone";

const Badge = ({
  children,
  color = "gray",
}: {
  children: React.ReactNode;
  color?: Tone;
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold whitespace-nowrap ${tone[color]}`}
    >
      {children}
    </span>
  );
};

export default Badge;
