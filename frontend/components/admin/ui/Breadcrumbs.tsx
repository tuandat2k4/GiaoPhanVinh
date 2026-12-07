const Breadcrumbs = ({ items }: { items: string[] }) => {
  return (
    <p className="mb-4 text-xs text-gray-400">
      {items.map((item, index) => (
        <span key={item}>
          {index > 0 && <span className="px-1">›</span>}
          {index === items.length - 1 ? (
            <b className="font-semibold text-gray-700">{item}</b>
          ) : (
            item
          )}
        </span>
      ))}
    </p>
  );
};

export default Breadcrumbs;
