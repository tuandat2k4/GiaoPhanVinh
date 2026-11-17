/* Logic tính lịch tháng — tuần bắt đầu từ Thứ Hai */

export const WEEK = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

export const MONTHS = [
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
];

/* yyyy-mm-dd */
export const keyOf = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

/* dd/MM/yyyy */
export const vnDate = (d: Date) =>
  `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(
    2,
    "0",
  )}/${d.getFullYear()}`;

export const weekdayName = (d: Date) =>
  ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"][
    d.getDay()
  ];

/* Tự tính lịch tháng — đủ số tuần cần thiết, không cố định 35 ô */
export const buildMonth = (year: number, month: number) => {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // T2 = đầu tuần
  const lastDay = new Date(year, month + 1, 0).getDate();
  const weeks = Math.ceil((offset + lastDay) / 7);

  return Array.from({ length: weeks * 7 }, (_, i) => {
    const d = new Date(year, month, 1 - offset + i);
    return {
      key: keyOf(d),
      date: d,
      day: d.getDate(),
      inMonth: d.getMonth() === month,
    };
  });
};
