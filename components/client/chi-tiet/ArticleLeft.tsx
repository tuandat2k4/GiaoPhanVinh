import Image from "next/image";
import Link from "next/link";
import { FaPen, FaShareAlt, FaTag } from "react-icons/fa";

const ArticleLeft = ({
  article,
  related,
}: {
  article: any;
  related: any[];
}) => {
  return (
    <article className="w-full md:w-3/4 bg-white rounded-xl p-4 md:p-6">
      {/* pill tag */}
      <span className="inline-block bg-[#04696C] text-white text-[11px] px-3 py-1 rounded-full">
        {article.sectionTitle}
      </span>

      {/* ảnh cover */}
      <div className="relative w-full aspect-video bg-gray-100 overflow-hidden my-4">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 70vw"
          className="object-cover"
        />
      </div>

      {/* tiêu đề */}
      <h1 className="text-xl md:text-2xl font-bold leading-snug">
        {article.title}
      </h1>

      {/* tác giả + ngày + nút chia sẻ */}
      <div className="flex items-end justify-between mt-3 pb-3 border-b border-gray-200">
        <div className="text-xs text-gray-500">
          <div className="flex items-center gap-1 text-black font-medium">
            <FaPen size={9} /> {article.author}
          </div>
          <div className="mt-1">{article.date}</div>
        </div>
        <button
          type="button"
          className="flex items-center gap-1 bg-[#04696C] text-white text-xs px-3 py-1 rounded hover:bg-[#0aa750]"
        >
          <FaShareAlt size={9} /> Chia sẻ
        </button>
      </div>

      {/* keywords dòng trên */}
      <div className="text-xs mt-2 text-gray-700">
        <span className="font-bold">Keywords:</span>{" "}
        {article.keywords.join(", ")}
      </div>

      {/* đoạn mở đầu xanh */}
      <p className="text-[15px] leading-7 text-[#04696C] font-medium mt-3">
        {article.excerpt}
      </p>

      {/* nội dung bài */}
      <div className="text-[15px] leading-7 text-gray-800 space-y-4 mt-4">
        {article.content.map((paragraph: string, index: number) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* chữ ký */}
      <div className="text-right text-sm font-bold text-[#c0392b] mt-4">
        {article.author}
      </div>
      <div className="w-24 h-0.5 bg-[#c0392b] ml-auto mt-1"></div>

      {/* hàng chia sẻ + từ khóa */}
      <div className="flex items-center justify-between mt-6 pb-4 border-b border-gray-200">
        <button
          type="button"
          className="bg-[#04696C] text-white text-xs px-3 py-1 rounded hover:bg-[#0aa750]"
        >
          Chia sẻ
        </button>
        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1">
            <FaTag size={11} /> Từ khóa:
          </span>
          {article.keywords.map((keyword: string) => (
            <span
              key={keyword}
              className="bg-[#04696C] text-white px-3 py-1 rounded-full"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {/* TIN LIÊN QUAN */}
      <div className="mt-6">
        <div className="font-extrabold text-lg border-l-4 border-[#04696C] pl-2">
          TIN LIÊN QUAN
        </div>
        <div className="mt-2 border-2 border-gray-200">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {related.map((item: any) => (
            <Link
              key={item.slug}
              href={`/chi-tiet/${item.slug}`}
              className="flex items-center gap-2 px-3 py-2.5 border-b border-gray-200 last:border-b-0 text-sm hover:bg-gray-50 hover:text-[#04696C]"
            >
              <span className="text-[#04696C] shrink-0">▣</span>
              <span className="line-clamp-1">{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ArticleLeft;
