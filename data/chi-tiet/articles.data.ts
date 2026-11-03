import { thoiSuPage } from "../danh-muc/thoi-su-page.data";
import { mucVuPage } from "../danh-muc/muc-vu-page.data";
import { phungVuPage } from "../danh-muc/phung-vu-page.data";
import { suyNiemPage } from "../danh-muc/suy-niem-page.data";
import { mediaPage } from "../danh-muc/media-page.data";

// nội dung từng bài, key = slug
const contents: Record<string, string[]> = {
  "giao-xu-song-ngoc-them-suc": [
    "GPVC – Trước khi bước vào cuộc khổ nạn, Đức Giêsu đã nhận chức các môn đệ, trao ban giới luật yêu thương và thiết lập Bí tích Thánh Thể để lưu lại bảo chứng tình yêu, đồng thời cho các môn đệ được tham dự vào mầu nhiệm.",
    "Ý thức tầm quan trọng của Bí tích Thánh Thể là nguồn mạch và chóp đỉnh của đời sống Kitô hữu, ngày 19/6/1916, Đức Cha Anrê Léonard Giusê Eloy Bắc đã thiết lập tuần chầu lượt tại Giáo phận Vinh.",
    "Trong những ngày cao điểm, các em thiếu nhi Thánh Thể cùng quý cha, quý tu sĩ và cộng đoàn giáo xứ đã quy tụ về ngôi thánh đường để cầu nguyện.",
    "Tạ ơn Chúa vì hồng ân Người đã thương ban cho cộng đoàn giáo xứ trong suốt tuần chầu lượt.",
  ],
  "su-diep-video-duc-thanh-cha-seoul-2027": [
    "WHĐ (22/10/2026) – Trong sứ điệp video nhân dịp mở đăng ký Đại hội Giới trẻ Thế giới Seoul 2027, Đức Thánh Cha Lêô XIV mời gọi người trẻ lên đường với niềm vui và nhiệt huyết.",
    "Đức Thánh Cha nhấn mạnh mỗi người trẻ đều mang trong mình một sứ mệnh, không ai là vô nghĩa trước mắt Thiên Chúa.",
    "Lễ khai mạc Đại hội sẽ được tổ chức tại Seoul, Hàn Quốc.",
  ],
  "van-phong-hdgmvn-thong-cao-giam-muc": [
    "WHĐ (22/10/2026) – Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam về việc xuất hiện thông tin ông Vũ Minh Hùng, được cho là “giám mục” do giáo phái Old Roman Catholic Church truyền chức.",
    "Văn phòng Hội đồng Giám mục Việt Nam khẳng định đây không phải là một chức vị được truyền chức hợp lệ theo Hiến pháp Giáo hội Công giáo.",
  ],
};

const pages = [thoiSuPage, mucVuPage, phungVuPage, suyNiemPage, mediaPage];

export const allArticles = pages.flatMap((page) =>
  page.sections.flatMap((section) =>
    section.articles.map((article) => ({
      ...article,
      category: page.title,
      sectionTitle: section.title,
      author: "Ban Truyền thông Giáo phận Vinh",
      keywords: [page.title, section.title],
      content: contents[article.slug] ?? [article.excerpt, article.excerpt],
    })),
  ),
);
