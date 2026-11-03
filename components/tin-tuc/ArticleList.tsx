"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// số bài viết trên 1 trang
const PAGE_SIZE = 10;

const ArticleList = ({ articles }: { articles: any[] }) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(articles.length / PAGE_SIZE);
  const list = articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section className="w-full md:w-3/4 bg-white rounded-xl p-4">
      {list.map((article, index) => (
        <Link
          key={`${article.slug}-${index}`}
          href={`/chi-tiet/${article.slug}`}
          className="flex gap-4 py-4 border-b border-gray-200 last:border-b-0 cursor-pointer"
        >
          <div className="relative w-32 h-32 shrink-0 bg-gray-100 overflow-hidden rounded">
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="128px"
              className="object-cover"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-sm leading-snug hover:text-[#04696C] line-clamp-2">
              {article.title}
            </h3>
            <div className="text-xs text-gray-500 mt-1">{article.date}</div>
            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
              {article.excerpt}
            </p>
          </div>
        </Link>
      ))}

      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-2 mt-6 pb-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`w-9 h-9 rounded text-sm cursor-pointer ${
                n === page
                  ? "bg-[#04696C] text-white font-bold"
                  : "bg-white border hover:border-[#04696C] hover:text-[#04696C]"
              }`}
            >
              {n}
            </button>
          ))}
          {page < totalPages && (
            <button
              type="button"
              onClick={() => setPage(page + 1)}
              className="w-9 h-9 rounded bg-white border text-sm hover:border-[#04696C] hover:text-[#04696C] cursor-pointer"
            >
              &gt;
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default ArticleList;
