"use client";

const TablePagination = ({
  total,
  unit = "bài viết",
  page,
  pageSize,
  onPage,
  onPageSize,
}: {
  total: number;
  unit?: string;
  page: number;
  pageSize: number;
  onPage: (p: number) => void;
  onPageSize: (n: number) => void;
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-admin-line px-4 py-3 text-xs text-gray-500">
      <span>
        Hiển thị {from}–{to} trong tổng số {total} {unit}
      </span>

      <div className="flex items-center gap-1">
        <select
          value={pageSize}
          onChange={(e) => onPageSize(Number(e.target.value))}
          className="mr-2 h-7 rounded-lg border border-admin-line bg-white px-2 text-xs text-gray-600"
        >
          {[10, 20, 50].map((n) => (
            <option key={n} value={n}>
              {n} / trang
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => onPage(page - 1)}
          disabled={page <= 1}
          className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-gray-600 disabled:opacity-40"
        >
          ‹
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onPage(n)}
            className={
              "grid h-7 w-7 place-items-center rounded-lg border " +
              (n === page
                ? "border-admin-teal bg-admin-teal text-white"
                : "border-admin-line bg-white text-gray-600")
            }
          >
            {n}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPage(page + 1)}
          disabled={page >= totalPages}
          className="grid h-7 w-7 place-items-center rounded-lg border border-admin-line bg-white text-gray-600 disabled:opacity-40"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default TablePagination;
