const AvatarCell = ({ name }: { name: string }) => (
  <div className="flex items-center gap-2">
    <div className="grid h-7 w-7 flex-none place-items-center rounded-full bg-admin-teal-soft text-xs font-bold text-admin-teal-dark">
      {name.charAt(0)}
    </div>
    <span className="text-sm text-gray-700">{name}</span>
  </div>
);

export default AvatarCell;
