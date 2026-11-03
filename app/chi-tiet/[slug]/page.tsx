import { notFound } from "next/navigation";

import ArticleLeft from "@/components/chi-tiet/ArticleLeft";
import Breadcrumb from "@/components/common/Breadcrumb";
import Sidebar from "@/components/common/Sidebar";
import { allArticles } from "@/data/chi-tiet/articles.data";

const ChiTietPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const article = allArticles.find((item) => item.slug === slug);

  if (!article) notFound();

  const related = allArticles.filter((item) => item.slug !== slug).slice(0, 8);

  return (
    <div className="w-full bg-[#eaeaea] px-3 pb-6 md:px-10">
      <Breadcrumb title={article.category} />

      <div className="flex flex-col md:flex-row gap-4 items-start">
        <ArticleLeft article={article} related={related} />
        <Sidebar />
      </div>
    </div>
  );
};

export default ChiTietPage;
