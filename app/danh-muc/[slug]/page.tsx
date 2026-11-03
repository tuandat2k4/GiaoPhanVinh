import { notFound } from "next/navigation";

import Breadcrumb from "@/components/common/Breadcrumb";
import GiaoHatList from "@/components/common/GiaoHatList";
import SectionBlock from "@/components/common/SectionBlock";
import { thoiSuPage } from "@/data/danh-muc/thoi-su-page.data";
import { mucVuPage } from "@/data/danh-muc/muc-vu-page.data";
import { phungVuPage } from "@/data/danh-muc/phung-vu-page.data";
import { suyNiemPage } from "@/data/danh-muc/suy-niem-page.data";
import { mediaPage } from "@/data/danh-muc/media-page.data";
import { giaoHatGiaoXuPage } from "@/data/danh-muc/giao-hat-giao-xu.data";

const DanhMucPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  if (slug === "giao-hat-giao-xu") {
    return (
      <div className="w-full bg-[#eaeaea] px-3 pb-6 md:px-10">
        <Breadcrumb title={giaoHatGiaoXuPage.title} />
        <GiaoHatList
          giaoHat={giaoHatGiaoXuPage.giaoHat}
          logo={giaoHatGiaoXuPage.logo}
        />
      </div>
    );
  }

  let page;

  switch (slug) {
    case "thoi-su":
      page = thoiSuPage;
      break;
    case "muc-vu":
      page = mucVuPage;
      break;
    case "phung-vu":
      page = phungVuPage;
      break;
    case "suy-niem":
      page = suyNiemPage;
      break;
    case "media":
      page = mediaPage;
      break;
    default:
      notFound();
  }

  return (
    <div className="w-full bg-[#eaeaea] px-3 pb-6 md:px-10">
      <Breadcrumb title={page.title} />

      {page.sections.map((section) => (
        <SectionBlock key={section.title} section={section} />
      ))}
    </div>
  );
};

export default DanhMucPage;
