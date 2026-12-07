import { notFound } from "next/navigation";

import Breadcrumb from "@/components/client/common/Breadcrumb";
import GiaoHatList from "@/components/client/common/GiaoHatList";
import SectionBlock from "@/components/client/common/SectionBlock";
import { thoiSuPage } from "@/data/client/danh-muc/thoi-su-page.data";
import { mucVuPage } from "@/data/client/danh-muc/muc-vu-page.data";
import { phungVuPage } from "@/data/client/danh-muc/phung-vu-page.data";
import { suyNiemPage } from "@/data/client/danh-muc/suy-niem-page.data";
import { mediaPage } from "@/data/client/danh-muc/media-page.data";
import { diocesesApi } from "@/services/api/dioceses";
import logo from "@/public/logo.webp";

export const instant = false;

const DanhMucPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  if (slug === "giao-hat-giao-xu") {
    const all = await diocesesApi.list();
    const giaoHat = all.filter((d) => d.status === "active");
    return (
      <div className="w-full bg-[#eaeaea] px-3 pb-6 md:px-10">
        <Breadcrumb title={"Giáo hạt - Giáo xứ"} />
        <GiaoHatList giaoHat={giaoHat} logo={logo} />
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
