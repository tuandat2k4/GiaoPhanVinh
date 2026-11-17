const EmptyState = ({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) => (
  <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
    <div className="grid h-14 w-14 place-items-center rounded-full bg-admin-bg text-2xl text-gray-300">
      {icon}
    </div>
    <div className="text-base font-bold text-admin-ink">{title}</div>
    <p className="m-0 max-w-sm text-sm text-admin-muted">{description}</p>
    {action && <div className="mt-2">{action}</div>}
  </div>
);

export default EmptyState;
