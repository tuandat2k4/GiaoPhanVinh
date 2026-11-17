import Image from "next/image";
import { notFound } from "next/navigation";

import Breadcrumb from "@/components/client/common/Breadcrumb";
import Sidebar from "@/components/client/common/Sidebar";
import ArticleList from "@/components/client/tin-tuc/ArticleList";
import { subPages } from "@/data/client/tin-tuc/sub-pages.data";

const TinTucPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const sub = subPages[slug];

  if (!sub) notFound();

  return (
    <div className="w-full bg-[#eaeaea] px-3 pb-6 md:px-10">
      <Breadcrumb
        title={sub.title}
        parent={sub.parent}
        parentHref={sub.parentHref}
      />

      <h1 className="text-lg md:text-xl font-bold text-[#04696C] underline mb-3">
        {sub.title}
      </h1>

      <div className="flex flex-col md:flex-row gap-4 items-start">
        {sub.image ? (
          // dành riêng cho mục con giáo hạt: chỉ hiện ảnh
          <section className="w-full md:w-3/4 bg-white rounded-xl p-4">
            <div className="relative w-full aspect-video bg-gray-100 overflow-hidden rounded">
              <Image
                src={sub.image}
                alt={sub.title}
                fill
                sizes="70vw"
                className="object-cover"
              />
            </div>
          </section>
        ) : (
          // mục con khác: list bài viết kèm ảnh
          <ArticleList key={slug} articles={sub.articles} />
        )}

        <Sidebar />
      </div>
    </div>
  );
};

export default TinTucPage;
