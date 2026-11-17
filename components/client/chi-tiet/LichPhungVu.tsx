const weekDays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const days: number[] = [
  ...[28, 29, 30].map((d) => -d), // âm = ngày tháng trước
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
];

const LichPhungVu = () => {
  return (
    <div className="bg-white rounded-xl p-4">
      <div className="flex items-center justify-between border-b-2 border-[#04696C] pb-2">
        <div className="text-xs font-bold text-[#04696C] uppercase">
          Lịch phụng vụ GP. Vinh
        </div>
        <div className="flex gap-2 text-[#04696C] text-xs">
          <button type="button">‹</button>
          <button type="button">›</button>
        </div>
      </div>

      <div className="text-center text-xs mt-2 text-gray-700">
        tháng 10 năm 2026
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs mt-2">
        {weekDays.map((day) => (
          <div key={day} className="font-bold text-[#04696C] py-1">
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          const isOtherMonth = day < 0;
          const isToday = day === 28 && !isOtherMonth;

          return (
            <div
              key={index}
              className={`py-1 rounded ${
                isOtherMonth
                  ? "text-gray-400"
                  : isToday
                    ? "bg-yellow-200 font-bold"
                    : ""
              }`}
            >
              {Math.abs(day)}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default LichPhungVu;
