import type { Metadata } from "next";
import MediaPage from "@/components/admin/media/MediaPage";

export const metadata: Metadata = {
  title: "Thư viện Media - CMS Admin",
};

const page = () => <MediaPage />;

export default page;
