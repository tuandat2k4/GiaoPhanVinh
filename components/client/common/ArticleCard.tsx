import Image from "next/image";
import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ArticleCard = ({ article }: { article: any }) => {
  return (
    <Link href={`/chi-tiet/${article.slug}`} className="bg-white">
      <div className="relative w-full aspect-video bg-gray-100 overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="33vw"
          className="object-cover"
        />
      </div>
      <div className="font-bold text-sm mt-2 line-clamp-2 hover:text-[#04696C]">
        {article.title}
      </div>
      <div className="text-xs text-gray-600 line-clamp-2 mt-1">
        {article.excerpt}
      </div>
    </Link>
  );
};

export default ArticleCard;
