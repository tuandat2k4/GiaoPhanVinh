import Image from "next/image";
import { notFound } from "next/navigation";

import Breadcrumb from "@/components/client/common/Breadcrumb";
import Sidebar from "@/components/client/common/Sidebar";
import ArticleList from "@/components/client/tin-tuc/ArticleList";
import { subPages } from "@/data/client/tin-tuc/sub-pages.data";
import { diocesesApi } from "@/services/api/dioceses";
import logo from "@/public/logo.webp";

export const instant = false;

const TinTucPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const all = await diocesesApi.list();
  const diocese = all.find((d) => d.slug === slug && d.status === "active");

  if (diocese) {
    return (
      <div className="w-full bg-[#eaeaea] px-3 pb-6 md:px-10">
        <Breadcrumb
          title={diocese.name}
          parent="Giáo hạt - Giáo xứ"
          parentHref="/danh-muc/giao-hat-giao-xu"
        />

        <h1 className="text-lg md:text-xl font-bold text-[#04696C] underline mb-3">
          {diocese.name}
        </h1>

        <div className="flex flex-col md:flex-row gap-4 items-start">
          <section className="w-full md:w-3/4 bg-white rounded-xl p-4">
            <div className="relative w-full aspect-video bg-gray-100 overflow-hidden rounded">
              {diocese.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={diocese.image}
                  alt={diocese.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={logo}
                  alt={diocese.name}
                  fill
                  sizes="70vw"
                  className="object-cover"
                />
              )}
            </div>
          </section>

          <Sidebar />
        </div>
      </div>
    );
  }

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
          <ArticleList key={slug} articles={sub.articles} />
        )}

        <Sidebar />
      </div>
    </div>
  );
};

export default TinTucPage;
