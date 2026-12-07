const PageHeader = ({
  icon,
  title,
  desc,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  action?: React.ReactNode;
}) => {
  return (
    <div className="mb-5 flex items-start justify-between gap-5">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-admin-teal-soft text-xl text-admin-teal transition-transform duration-200 hover:scale-105">
          {icon}
        </div>
        <div>
          <h1 className="mb-1 text-2xl font-bold text-admin-ink">{title}</h1>
          <p className="m-0 text-sm text-admin-muted">{desc}</p>
        </div>
      </div>
      {action}
    </div>
  );
};

export default PageHeader;
