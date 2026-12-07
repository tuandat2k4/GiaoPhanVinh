const BarChart = ({ data }: { data: number[] }) => {
  return (
    <div className="flex h-44 items-end gap-3 border-b border-admin-line px-2 pb-5 pt-3">
      {data.map((height, index) => (
        <div
          key={index}
          style={{ height: `${height}%` }}
          className="flex-1 rounded-t bg-admin-teal-soft"
        />
      ))}
    </div>
  );
};

export default BarChart;
