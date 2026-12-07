import Badge from "./Badge";
import type { Tone } from "./tone";

const statusMap: Record<string, { label: string; color: Tone }> = {
  published: { label: "Đã xuất bản", color: "green" },
  pending: { label: "Chờ duyệt", color: "orange" },
  draft: { label: "Bản nháp", color: "gray" },
  active: { label: "Đang hoạt động", color: "green" },
  hidden: { label: "Đang ẩn", color: "gray" },
};

const StatusBadge = ({ status }: { status: string }) => {
  const item = statusMap[status] ?? statusMap.draft;

  return (
    <Badge color={item.color}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {item.label}
    </Badge>
  );
};

export default StatusBadge;
