import Card from "@/components/admin/ui/Card";
import { tone, type Tone } from "@/components/admin/ui/tone";

const StatCard = ({
  icon,
  title,
  value,
  label,
  trend,
  color = "blue",
}: {
  icon: React.ReactNode;
  title?: string;
  value: string;
  label: string;
  trend?: string;
  color?: Tone;
}) => {
  return (
    <Card className="flex items-center gap-3 p-4">
      <div
        className={`grid h-11 w-11 place-items-center rounded-xl text-lg ${tone[color]}`}
      >
        {icon}
      </div>

      <div>
        {title && (
          <p className="m-0 text-xs font-bold text-admin-ink">{title}</p>
        )}
        <p className="m-0 text-xl font-bold text-admin-ink">{value}</p>
        <p className="m-0 text-xs text-gray-500">{label}</p>
      </div>

      {trend && (
        <span className="ml-auto text-xs font-bold text-emerald-600">
          {trend}
        </span>
      )}
    </Card>
  );
};

export default StatCard;
