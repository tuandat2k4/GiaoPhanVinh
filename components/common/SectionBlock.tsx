import Link from "next/link";
import React from "react";
import ArticleCard from "./ArticleCard";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SectionBlock = ({ section }: { section: any }) => {
  return (
    <div className="mt-4">
      <div className="bg-[#04696C] flex justify-between items-center px-3 py-2">
        <div className="font-extrabold text-white text-sm uppercase">
          {section.title}
        </div>
        <Link
          href="#"
          className="text-xs text-[#d4f542] whitespace-nowrap hover:underline"
        >
          Xem tất cả tin tức →
        </Link>
      </div>
      <div className="bg-white p-3 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {section.articles.map((article: any) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
};

export default SectionBlock;
