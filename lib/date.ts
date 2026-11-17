// "12/11/2026" -> "2026-11-12"
export const toISODate = (vn: string) => {
  const [d, m, y] = vn.split("/").map(Number);
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
};
