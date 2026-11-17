import tab1 from "../../../public/tab-1.webp";
import tab2 from "../../../public/tab-2.webp";
import tab4 from "../../../public/tab-4.webp";
import tab5 from "../../../public/tab-5.webp";
import tab7 from "../../../public/tab-7.webp";
import tab8 from "../../../public/tab-8.webp";
import tab9 from "../../../public/tab-9.webp";
import tab13 from "../../../public/tab-13.webp";
import tab14 from "../../../public/tab-14.webp";
import tab15 from "../../../public/tab-15.webp";
import tab16 from "../../../public/tab-16.webp";
import tab17 from "../../../public/tab-17.webp";
import tab18 from "../../../public/tab-18.webp";
import tab19 from "../../../public/tab-19.webp";
import main1 from "../../../public/main-1.webp";
import main2 from "../../../public/main-2.webp";
import main3 from "../../../public/main-3.webp";
import main4 from "../../../public/main-4.webp";
import main5 from "../../../public/main-5.webp";

import { StaticImageData } from "next/image";

type SubArticle = {
  slug: string;
  title: string;
  image: StaticImageData;
  date: string;
  excerpt: string;
};

type SubPage = {
  parent: string;
  parentHref: string;
  title: string;
  articles: SubArticle[];
  // có images thì hiển thị list ảnh, không hiển thị bài viết
  image?: StaticImageData;
};

// data cho các trang mục con, key = slug trên URL
export const subPages: {
  [slug: string]: SubPage;
} = {
  // ============ MỤC VỤ ============
  "hon-nhan-gia-dinh": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "HÔN NHÂN - GIA ĐÌNH",
    articles: [
      {
        slug: "hoc-theo-thanh-teresa",
        title:
          "Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa: Chương mở đầu",
        image: tab4,
        date: "17/10/2026",
        excerpt:
          "Nếu bạn là bậc cha mẹ, bạn cũng có thể hữu ích trong việc giáo dục con cái thông qua những câu chuyện về cô bé Têrêsa.",
      },
      {
        slug: "hoi-dap-duc-tin",
        title: "Hỏi đáp: Đức tin và đời sống hằng ngày",
        image: tab5,
        date: "16/10/2026",
        excerpt:
          "Một số câu hỏi thường gặp của giáo dân về đức tin và đời sống.",
      },
      {
        slug: "sinh-hoat-gia-dinh",
        title: "Chương trình sinh hoạt gia đình Chúa bữa nay",
        image: tab7,
        date: "15/10/2026",
        excerpt:
          "Sinh hoạt gia đình giúp các gia đình cùng gắn kết trong Chúa.",
      },
      {
        slug: "thanh-le-hau-hoa",
        title: "Thánh lễ tạ ơn và công bố thành lập Giáo xứ Hậu Hòa",
        image: tab8,
        date: "14/10/2026",
        excerpt: "Cộng đoàn Giáo xứ Hậu Hòa vừa được công bố thành lập.",
      },
      {
        slug: "lien-doan-thieu-nhi-thanh-the",
        title:
          "Liên đoàn Thiếu nhi Thánh Thể Giáo phận Vinh mừng lễ Thánh Gioan Phaolô II",
        image: tab9,
        date: "13/10/2026",
        excerpt:
          "Các em thiếu nhi Thánh Thể long trọng mừng ngày Bổn mạng Liên đoàn.",
      },
      {
        slug: "sinh-hoat-thieu-nhi",
        title: "Sinh hoạt Thiếu nhi Thánh Thể trong tháng Mười",
        image: tab14,
        date: "12/10/2026",
        excerpt:
          "Các em thiếu nhi sinh hoạt theo chương trình học hành Lạy Chúa.",
      },
      {
        slug: "ghi-chu-tin-ly",
        title:
          "Ghi chú tín lý của Bộ Giáo lý Đức tin về sự cộng tác của Đức Maria",
        image: tab15,
        date: "11/10/2026",
        excerpt:
          "Trong công trình cứu độ, Đức Maria có sự cộng tác đặc biệt với các Đấng Kitô.",
      },
      {
        slug: "loi-chua-1",
        title:
          "Thứ Ba trong Tuần XXVIII Thường niên: Lời Chúa dạy về sự bền chí",
        image: tab16,
        date: "10/10/2026",
        excerpt:
          "Tin Mừng hôm nay nhắc nhở mỗi người giữ lòng kiên trì trong sự gọi.",
      },
      {
        slug: "loi-chua-2",
        title: "Lời Chúa trong Tuần XXVIII Thường niên",
        image: tab17,
        date: "09/10/2026",
        excerpt: "Mỗi ngày trong tuần, bạn có thể đọc và chiêm niệm Lời Chúa.",
      },
      {
        slug: "loi-chua-3",
        title: "Lời Chúa Chủ nhật: Tiếng Chúa gọi ta ra rào",
        image: tab18,
        date: "08/10/2026",
        excerpt:
          "Chúa gọi mỗi người ra khỏi nơi quen thuộc để bước vào sứ điệp mới.",
      },
      {
        slug: "van-phong-tgm",
        title: "Cáo phó: Ông cố Carôlô Nguyễn Đình Lịch",
        image: tab4,
        date: "07/10/2026",
        excerpt:
          "Văn phòng Tòa Giám mục trân trọng công bố về việc cáo phó Ông cố Carôlô Nguyễn Đình Lịch.",
      },
      {
        slug: "ban-muc-vu-tu-thien",
        title: "Ban Mục vụ Từ Thiện Thánh Chúa Vinh",
        image: tab5,
        date: "06/10/2026",
        excerpt:
          "Hoạt động trợ giúp người khó khăn trong Giáo phận trong tuần qua.",
      },
      {
        slug: "muc-vu-giao-luy",
        title:
          "Đức Cha Phụ tá Phêrô Nguyễn Văn Viên thăm viếng các giáo xứ trong Giáo phận",
        image: tab7,
        date: "05/10/2026",
        excerpt:
          "Chủ sự thánh lễ ban bí tích Thêm sức cho 67 em thiếu niên trong giáo xứ.",
      },
      {
        slug: "giao-xu-song-ngoc-mung-thanh-le-ta-on",
        title: "Giáo xứ Song Ngọc mừng thánh lễ tạ ơn trong Tuần chầu lượt",
        image: tab8,
        date: "04/10/2026",
        excerpt:
          "Sáng thứ Bảy trong những ngày cao điểm Tuần Chầu lượt, cộng đoàn giáo xứ quy tụ dự lễ.",
      },
      {
        slug: "tap-huan-giao-ly-vien-quy-hau",
        title: "Kỳ tập huấn Giáo lý viên Giáo hạt Quy Hậu",
        image: tab9,
        date: "03/10/2026",
        excerpt:
          "Kỳ tập huấn thường niên dành cho Giáo lý viên các Giáo hạt trong toàn Giáo phận.",
      },
      {
        slug: "dat-vien-da-goc-con-cuong",
        title: "Thánh lễ đặt viên đá góc xây dựng Nhà thờ Giáo họ Con Cuông",
        image: tab14,
        date: "02/10/2026",
        excerpt:
          "Các giáo họ của Giáo xứ Con Cuông đã quy tụ về dự lễ đặt viên đá góc.",
      },
      {
        slug: "su-diep-video-duc-thanh-cha-seoul-2027",
        title:
          "Sứ điệp Video - Đức Thánh Cha mời gọi người trẻ đăng ký Đại hội Seoul 2027",
        image: tab15,
        date: "01/10/2026",
        excerpt:
          "Đức Thánh Cha nhấn mạnh mỗi người trẻ đều mang trong mình một sứ mệnh.",
      },
      {
        slug: "van-phong-hdgmvn-thong-cao-giam-muc",
        title:
          "Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” truyền chức",
        image: tab16,
        date: "30/09/2026",
        excerpt:
          "Văn phòng Hội đồng Giám mục Việt Nam khẳng định đây không phải là một chức vụ hợp lệ.",
      },
      {
        slug: "ba-ngay-lenh-denh-tren-bien",
        title:
          "Ba ngày lênh đênh trên biển: Vị giám mục truyền giáo nối tận cùng trái đất",
        image: tab17,
        date: "29/09/2026",
        excerpt:
          "Ngài vừa đi vừa cầu nguyện trước Thánh Thể, bởi nếu đứng lại, muối sẽ khiến ngài không thể cầu nguyện.",
      },
      {
        slug: "giao-xu-song-ngoc-them-suc",
        title:
          "Giáo xứ Song Ngọc: Đức Cha Phụ tá chủ sự thánh lễ ban bí tích Thêm sức",
        image: tab18,
        date: "28/09/2026",
        excerpt:
          "Đức Giám mục phụ tá đã viếng thăm và chủ sự thánh lễ ban bí tích thêm sức cho 67 em thiếu niên.",
      },
      {
        slug: "giam-muc-truyen-chuc",
        title:
          "Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” Old Roman Catholic",
        image: tab4,
        date: "27/09/2026",
        excerpt:
          "Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam.",
      },
      {
        slug: "hoi-nghe-muc-vu-truyen-thong",
        title: "Hội ngộ Mục vụ Truyền thông 2026: Ngày làm việc thứ nhất",
        image: tab5,
        date: "26/09/2026",
        excerpt:
          "Ủy ban Truyền thông Xã hội khai mạc hội ngộ Mục vụ Truyền thông 2026.",
      },
      {
        slug: "hoc-theo-thanh-teresa",
        title: "Học theo Thánh Têrêsa: Chương 1 - Bông hoa nhỏ khôn ngoan",
        image: tab7,
        date: "25/09/2026",
        excerpt:
          "Gương sống của Thánh Têrêsa là bài học cho mọi người về lòng khiêm nhường.",
      },
      {
        slug: "hoi-dap-duc-tin",
        title: "Hỏi đáp: Gia đình Kitô giáo trong thời gian hiện đại",
        image: tab8,
        date: "24/09/2026",
        excerpt:
          "Một số câu hỏi thường gặp của giáo dân về đức tin và đời sống gia đình.",
      },
      {
        slug: "sinh-hoat-gia-dinh",
        title: "Sinh hoạt gia đình Chúa bữa nay: Chủ đề tháng Mười",
        image: tab9,
        date: "23/09/2026",
        excerpt:
          "Sinh hoạt gia đình giúp các gia đình cùng gắn kết trong Chúa.",
      },
      {
        slug: "thanh-le-hau-hoa",
        title: "Thánh lễ tạ ơn và công bố thành lập Giáo xứ Hậu Hòa",
        image: tab14,
        date: "22/09/2026",
        excerpt: "Cộng đoàn Giáo xứ Hậu Hòa vừa được công bố thành lập.",
      },
      {
        slug: "lien-doan-thieu-nhi-thanh-the",
        title:
          "Liên đoàn Thiếu nhi Thánh Thể mừng lễ Thánh Gioan Phaolô II – Bổn mạng",
        image: tab15,
        date: "21/09/2026",
        excerpt:
          "Các em thiếu nhi Thánh Thể long trọng mừng ngày Bổn mạng Liên đoàn.",
      },
      {
        slug: "sinh-hoat-thieu-nhi",
        title: "Sinh hoạt Thiếu nhi Thánh Thể trong tháng Chín",
        image: tab16,
        date: "20/09/2026",
        excerpt:
          "Các em thiếu nhi sinh hoạt theo chương trình học hành Lạy Chúa.",
      },
      {
        slug: "ghi-chu-tin-ly",
        title:
          "Ghi chú tín lý: Sự cộng tác của Đức Maria trong công trình cứu độ",
        image: tab17,
        date: "19/09/2026",
        excerpt:
          "Trong công trình cứu độ, Đức Maria có sự cộng tác đặc biệt với các Đấng Kitô.",
      },
      {
        slug: "loi-chua-1",
        title: "Lời Chúa thứ Hai trong Tuần XXVIII Thường niên",
        image: tab18,
        date: "18/09/2026",
        excerpt:
          "Tin Mừng hôm nay nhắc nhở mỗi người giữ lòng kiên trì trong sự gọi.",
      },
      {
        slug: "loi-chua-2",
        title: "Lời Chúa trong Tuần XXVII Thường niên",
        image: tab4,
        date: "17/09/2026",
        excerpt: "Mỗi ngày trong tuần, bạn có thể đọc và chiêm niệm Lời Chúa.",
      },
      {
        slug: "loi-chua-3",
        title: "Lời Chúa Chủ nhật: Tiếng Chúa gọi ta ra rào",
        image: tab5,
        date: "16/09/2026",
        excerpt:
          "Chúa gọi mỗi người ra khỏi nơi quen thuộc để bước vào sứ điệp mới.",
      },
      {
        slug: "van-phong-tgm",
        title: "Văn phòng Tòa Giám mục công bố danh sách các phẩm sắc tuần lễ",
        image: tab7,
        date: "15/09/2026",
        excerpt:
          "Văn phòng Tòa Giám mục trân trọng công bố về lịch phẩm sắc tuần lễ.",
      },
      {
        slug: "ban-muc-vu-tu-thien",
        title: "Ban Mục vụ Từ Thiện: Báo cáo hoạt động tháng Chín",
        image: tab8,
        date: "14/09/2026",
        excerpt:
          "Hoạt động trợ giúp người khó khăn trong Giáo phận trong tháng vừa qua.",
      },
      {
        slug: "muc-vu-giao-luy",
        title: "Đức Cha Phụ tá thăm viếng các giáo xứ trong Giáo hạt Quy Hậu",
        image: tab9,
        date: "13/09/2026",
        excerpt:
          "Chủ sự thánh lễ ban bí tích Thêm sức cho các em thiếu niên trong giáo xứ.",
      },
      {
        slug: "giao-xu-song-ngoc-mung-thanh-le-ta-on",
        title: "Giáo xứ Song Ngọc mừng thánh lễ tạ ơn trong Tuần chầu lượt",
        image: tab14,
        date: "12/09/2026",
        excerpt:
          "Sáng thứ Bảy trong những ngày cao điểm Tuần Chầu lượt, cộng đoàn giáo xứ quy tụ dự lễ.",
      },
      {
        slug: "tap-huan-giao-ly-vien-quy-hau",
        title: "Kỳ tập huấn Giáo lý viên Giáo hạt Quy Hậu",
        image: tab15,
        date: "11/09/2026",
        excerpt:
          "Kỳ tập huấn thường niên dành cho Giáo lý viên các Giáo hạt trong toàn Giáo phận.",
      },
      {
        slug: "dat-vien-da-goc-con-cuong",
        title: "Thánh lễ đặt viên đá góc xây dựng Nhà thờ Giáo họ Con Cuông",
        image: tab16,
        date: "10/09/2026",
        excerpt:
          "Các giáo họ của Giáo xứ Con Cuông đã quy tụ về dự lễ đặt viên đá góc.",
      },
      {
        slug: "su-diep-video-duc-thanh-cha-seoul-2027",
        title:
          "Sứ điệp Video - Đức Thánh Cha mời gọi người trẻ tham dự Đại hội Seoul 2027",
        image: tab17,
        date: "09/09/2026",
        excerpt:
          "Đức Thánh Cha nhấn mạnh mỗi người trẻ đều mang trong mình một sứ mệnh.",
      },
      {
        slug: "van-phong-hdgmvn-thong-cao-giam-muc",
        title: "Văn phòng Hội đồng Giám mục Việt Nam: Nguyên văn thông cáo",
        image: tab18,
        date: "08/09/2026",
        excerpt:
          "Nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam về việc truyền chức.",
      },
      {
        slug: "ba-ngay-lenh-denh-tren-bien",
        title: "Ba ngày lênh đênh trên biển: Vị giám mục truyền giáo",
        image: tab4,
        date: "07/09/2026",
        excerpt:
          "Chỉ 5% diện tích đất, nhưng đã có hơn 3 triệu tín đồ đang sống và làm việc.",
      },
      {
        slug: "giao-xu-song-ngoc-them-suc",
        title:
          "Giáo xứ Song Ngọc: Đức Cha Phụ tá chủ sự thánh lễ ban bí tích Thêm sức",
        image: tab5,
        date: "06/09/2026",
        excerpt:
          "Đức Giám mục phụ tá đã viếng thăm và chủ sự thánh lễ ban bí tích thêm sức cho 67 em.",
      },
      {
        slug: "giam-muc-truyen-chuc",
        title: "Thông cáo về thông tin “giám mục” truyền chức không hợp lệ",
        image: tab7,
        date: "05/09/2026",
        excerpt:
          "Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam.",
      },
      {
        slug: "hoi-nghe-muc-vu-truyen-thong",
        title: "Hội ngộ Mục vụ Truyền thông 2026: Ngày làm việc thứ hai",
        image: tab8,
        date: "04/09/2026",
        excerpt:
          "Ủy ban Truyền thông Xã hội khai mạc hội ngộ Mục vụ Truyền thông 2026.",
      },
      {
        slug: "hoc-theo-thanh-teresa",
        title: "Học theo Thánh Têrêsa: Bài học về sự khiêm nhường",
        image: tab9,
        date: "03/09/2026",
        excerpt:
          "Gương sống của Thánh Têrêsa là bài học cho mọi người về lòng khiêm nhường.",
      },
      {
        slug: "hoi-dap-duc-tin",
        title: "Hỏi đáp: Sống sự sống gia đình Kitô giáo giữa thế giới hôm nay",
        image: tab14,
        date: "02/09/2026",
        excerpt:
          "Một số câu hỏi thường gặp của giáo dân về đức tin và đời sống.",
      },
      {
        slug: "sinh-hoat-gia-dinh",
        title: "Chương trình sinh hoạt gia đình Chúa bữa nay: Gương gia đình",
        image: tab15,
        date: "01/09/2026",
        excerpt:
          "Sinh hoạt gia đình giúp các gia đình cùng gắn kết trong Chúa.",
      },
      {
        slug: "thanh-le-hau-hoa",
        title: "Cộng đoàn Giáo xứ Hậu Hòa hân hoan chào mừng",
        image: tab16,
        date: "31/08/2026",
        excerpt: "Cộng đoàn Giáo xứ Hậu Hòa vừa được công bố thành lập.",
      },
      {
        slug: "lien-doan-thieu-nhi-thanh-the",
        title: "Liên đoàn Thiếu nhi Thánh Thể: Bổn mạng trong niềm vui",
        image: tab17,
        date: "30/08/2026",
        excerpt:
          "Các em thiếu nhi Thánh Thể long trọng mừng ngày Bổn mạng Liên đoàn.",
      },
      {
        slug: "sinh-hoat-thieu-nhi",
        title: "Sinh hoạt Thiếu nhi Thánh Thể: Lạy Chúa trong gia đình",
        image: tab18,
        date: "29/08/2026",
        excerpt:
          "Các em thiếu nhi sinh hoạt theo chương trình học hành Lạy Chúa.",
      },
    ],
  },
  "truyen-thong-xa-hoi": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "TRUYỀN THÔNG XÃ HỘI",
    articles: [
      {
        slug: "hoi-nghe-muc-vu-truyen-thong",
        title:
          "Hội ngộ Mục vụ Truyền thông 2026 của Ủy ban Truyền thông Xã hội: Ngày làm việc thứ nhất",
        image: main2,
        date: "21/10/2026",
        excerpt:
          "Ủy ban Truyền thông Xã hội khai mạc hội ngộ Mục vụ Truyền thông 2026.",
      },
      {
        slug: "su-diep-video-duc-thanh-cha-seoul-2027",
        title:
          "Sứ điệp Video - Đức Thánh Cha mời gọi người trẻ đăng ký tham dự Đại hội Giới trẻ Thế giới Seoul 2027",
        image: tab1,
        date: "22/10/2026",
        excerpt:
          "Nhân dịp mở đăng ký Đại hội Giới trẻ Thế giới Seoul 2027, Đức Thánh Cha Lêô XIV mời gọi người trẻ lên đường với niềm vui và nhiệt huyết.",
      },
      {
        slug: "van-phong-hdgmvn-thong-cao-giam-muc",
        title:
          "Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” Giáo phái Old Roman Catholic truyền chức",
        image: tab2,
        date: "22/10/2026",
        excerpt:
          "Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam về việc xuất hiện thông tin ông Vũ Minh Hùng.",
      },
    ],
  },
  "loan-bao-tin-mung": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "LOAN BÁO TIN MỪNG",
    articles: [
      {
        slug: "ghi-chu-tin-ly",
        title:
          "Ghi chú tín lý của Bộ Giáo lý Đức tin về một số tướng hiệu liên quan đến sự cộng tác của Đức Maria",
        image: tab14,
        date: "13/10/2026",
        excerpt:
          "Trong công trình cứu độ, Đức Maria có sự cộng tác đặc biệt với các Đấng Kitô.",
      },
      {
        slug: "hoc-theo-thanh-teresa",
        title:
          "Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa: Chương mở đầu - Giới thiệu",
        image: tab13,
        date: "14/10/2026",
        excerpt:
          "Nếu bạn là bậc cha mẹ, bạn cũng có thể hữu ích trong việc giáo dục con cái thông qua những câu chuyện về cô bé Têrêsa.",
      },
      {
        slug: "van-phong-tgm",
        title: "Cáo phó: Ông cố Carôlô Nguyễn Đình Lịch",
        image: tab7,
        date: "20/10/2026",
        excerpt:
          "Văn phòng Tòa Giám mục trân trọng công bố về việc cáo phó Ông cố Carôlô Nguyễn Đình Lịch.",
      },
    ],
  },
  "van-hoa-nghe-thuat": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "VĂN HÓA – NGHỆ THUẬT – THÁNH NHẠC",
    articles: [
      {
        slug: "thanh-ca-muc-vu-xu-niem-01",
        title: "Thánh ca Mục vụ - Xuân niên: Bài ca mừng Chúa Phục Sinh",
        image: tab15,
        date: "12/10/2026",
        excerpt: "Album Thánh ca Mục vụ Xuân niên với những bài ca sắt lòng.",
      },
      {
        slug: "thanh-ca-muc-vu-xu-niem-02",
        title: "Thánh ca Mục vụ - Xuân niên: Lòng ta hân hoan",
        image: tab16,
        date: "11/10/2026",
        excerpt: "Bài hát mừng Chúa trong ngày Phục Sinh.",
      },
      {
        slug: "thanh-ca-muc-vu-xu-niem-03",
        title: "Thánh ca Mục vụ - Xuân niên: Tiếng Chúa gọi ta ra rào",
        image: tab17,
        date: "10/10/2026",
        excerpt: "Thánh ca dâng lên trong Ngày thánh Thánh Thể.",
      },
    ],
  },
  "bac-ai-xa-hoi": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "BÁC ÁI XÃ HỘI – CARITAS",
    articles: [
      {
        slug: "ban-muc-vu-tu-thien",
        title: "Ban Mục vụ Từ Thiện Thánh Chúa Vinh",
        image: tab8,
        date: "19/10/2026",
        excerpt:
          "Hoạt động trợ giúp người khó khăn trong Giáo phận trong tuần qua.",
      },
      {
        slug: "sinh-hoat-thieu-nhi",
        title: "Sinh hoạt Thiếu nhi Thánh Thể trong tháng Mười",
        image: main5,
        date: "18/10/2026",
        excerpt:
          "Các em thiếu nhi sinh hoạt theo chương trình học hành Lạy Chúa.",
      },
      {
        slug: "hinh-anh-sinh-hoat-01",
        title: "Hình ảnh sinh hoạt của Ban Mục vụ Từ Thiện",
        image: tab18,
        date: "09/10/2026",
        excerpt: "Những khoảnh khắc các tình nhân bạn bè đồng hành.",
      },
    ],
  },
  "dong-tu-hoi-doan": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "DÒNG TU – HỘI ĐOÀN",
    articles: [
      {
        slug: "lien-doan-thieu-nhi-thanh-the",
        title:
          "Liên đoàn Thiếu nhi Thánh Thể Giáo phận Vinh mừng lễ Thánh Gioan Phaolô II – Bổn mạng Liên đoàn",
        image: main3,
        date: "20/10/2026",
        excerpt:
          "Các em thiếu nhi Thánh Thể long trọng mừng ngày Bổn mạng Liên đoàn.",
      },
      {
        slug: "sinh-hoat-gia-dinh",
        title: "Chương trình sinh hoạt gia đình Chúa bữa nay",
        image: tab19,
        date: "17/10/2026",
        excerpt:
          "Sinh hoạt gia đình giúp các gia đình cùng gắn kết trong Chúa.",
      },
      {
        slug: "hinh-anh-sinh-hoat-02",
        title: "Hình ảnh sinh hoạt của các Hội đoàn Thiếu nhi",
        image: main1,
        date: "08/10/2026",
        excerpt: "Tổng hợp hình ảnh sinh hoạt trong tháng vừa qua.",
      },
    ],
  },
  "giao-duc-cong-giao": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "GIÁO DỤC KITÔ GIÁO – CHỦNG VIỆN – ƠN GỌI",
    articles: [
      {
        slug: "tap-huan-giao-ly-vien-quy-hau",
        title: "Kỳ tập huấn Giáo lý viên Giáo hạt Quy Hậu",
        image: tab5,
        date: "16/10/2026",
        excerpt:
          "Kỳ tập huấn thường niên dành cho Giáo lý viên các Giáo hạt trong toàn Giáo phận.",
      },
      {
        slug: "hoc-theo-thanh-teresa",
        title:
          "Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa: Chương mở đầu",
        image: tab13,
        date: "14/10/2026",
        excerpt:
          "Gương giáo dục của các bậc cha mẹ trong việc nuôi dưỡng con cái.",
      },
      {
        slug: "hoi-dap-duc-tin",
        title: "Hỏi đáp: Đức tin và đời sống hằng ngày",
        image: tab15,
        date: "12/10/2026",
        excerpt:
          "Một số câu hỏi thường gặp của giáo dân về đức tin và đời sống.",
      },
    ],
  },
  "kinh-thanh-giao-ly": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "KINH THÁN - GIÁO LÝ ĐỨC TIN",
    articles: [
      {
        slug: "loi-chua-1",
        title:
          "Thứ Ba trong Tuần XXVIII Thường niên: Lời Chúa dạy về sự bền chí",
        image: tab16,
        date: "11/10/2026",
        excerpt:
          "Tin Mừng hôm nay nhắc nhở mỗi người giữ lòng kiên trì trong sự gọi.",
      },
      {
        slug: "loi-chua-2",
        title: "Lời Chúa trong Tuần XXVIII Thường niên",
        image: tab17,
        date: "10/10/2026",
        excerpt: "Mỗi ngày trong tuần, bạn có thể đọc và chiêm niệm Lời Chúa.",
      },
      {
        slug: "loi-chua-3",
        title: "Lời Chúa Chủ nhật: Tiếng Chúa gọi ta ra rào",
        image: tab18,
        date: "09/10/2026",
        excerpt:
          "Chúa gọi mỗi người ra khỏi nơi quen thuộc để bước vào sứ điệp mới.",
      },
    ],
  },
  "gioi-tre-sinh-vien": {
    parent: "Mục vụ",
    parentHref: "/danh-muc/muc-vu",
    title: "GIỚI TRẺ - SINH VIÊN - DI DÂN",
    articles: [
      {
        slug: "su-diep-video-duc-thanh-cha-seoul-2027",
        title:
          "Sứ điệp Video - Đức Thánh Cha mời gọi người trẻ đăng ký tham dự Đại hội Giới trẻ Thế giới Seoul 2027",
        image: tab1,
        date: "22/10/2026",
        excerpt:
          "Đức Thánh Cha nhấn mạnh mỗi người trẻ đều mang trong mình một sứ mệnh.",
      },
      {
        slug: "lien-doan-thieu-nhi-thanh-the",
        title:
          "Liên đoàn Thiếu nhi Thánh Thể mừng lễ Thánh Gioan Phaolô II – Bổn mạng Liên đoàn",
        image: main3,
        date: "20/10/2026",
        excerpt:
          "Các em thiếu nhi Thánh Thể long trọng mừng ngày Bổn mạng Liên đoàn.",
      },
      {
        slug: "kenh-youtube-giao-phan-vinh-01",
        title:
          "Kênh Youtube Giáo phận Vinh: Những chương trình dành cho giới trẻ",
        image: tab9,
        date: "07/10/2026",
        excerpt: "Tổng hợp các video hữu ích trên kênh Youtube của Giáo phận.",
      },
    ],
  },

  // ============ THỜI SỰ ============
  "van-phong-tgm": {
    parent: "Thời sự",
    parentHref: "/danh-muc/thoi-su",
    title: "VĂN PHÒNG TGM - CÁC BAN MỤC VỤ",
    articles: [
      {
        slug: "van-phong-tgm",
        title:
          "Cáo phó: Ông cố Carôlô Nguyễn Đình Lịch (Thân phụ của Linh mục Giuse Nguyễn Đình Khấn)",
        image: tab7,
        date: "20/10/2026",
        excerpt:
          "Văn phòng Tòa Giám mục trân trọng công bố về việc cáo phó Ông cố Carôlô Nguyễn Đình Lịch.",
      },
      {
        slug: "giam-muc-truyen-chuc",
        title:
          "Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” Giáo phái Old Roman Catholic truyền chức",
        image: main1,
        date: "22/10/2026",
        excerpt:
          "Văn phòng Hội đồng Giám mục Việt Nam khẳng định đây không phải là một chức vụ được truyền chức hợp lệ.",
      },
      {
        slug: "van-phong-hdgmvn-thong-cao-giam-muc",
        title:
          "Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” truyền chức",
        image: tab2,
        date: "22/10/2026",
        excerpt:
          "Nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam.",
      },
    ],
  },
  "sinh-hoat-muc-vu": {
    parent: "Thời sự",
    parentHref: "/danh-muc/thoi-su",
    title: "SINH HOẠT MỤC VỤ GIÁO PHẬN",
    articles: [
      {
        slug: "giao-xu-song-ngoc-them-suc",
        title:
          "Giáo xứ Song Ngọc: Đức Cha Phụ tá Phêrô Nguyễn Văn Viên chủ sự thánh lễ ban bí tích Thêm sức",
        image: tab4,
        date: "17/10/2026",
        excerpt:
          "Đức Giám mục phụ tá đã viếng thăm và chủ sự thánh lễ ban bí tích thêm sức cho 67 em thiếu niên.",
      },
      {
        slug: "muc-vu-giao-luy",
        title:
          "Đức Cha Phụ tá Phêrô Nguyễn Văn Viên thăm viếng các giáo xứ trong Giáo phận",
        image: tab9,
        date: "18/10/2026",
        excerpt:
          "Chủ sự thánh lễ ban bí tích Thêm sức cho 67 em thiếu niên trong giáo xứ.",
      },
      {
        slug: "tap-huan-giao-ly-vien-quy-hau",
        title: "Kỳ tập huấn Giáo lý viên Giáo hạt Quy Hậu",
        image: tab5,
        date: "16/10/2026",
        excerpt:
          "Kỳ tập huấn thường niên dành cho Giáo lý viên các Giáo hạt trong toàn Giáo phận.",
      },
    ],
  },
  "giao-hoi-cong-giao": {
    parent: "Thời sự",
    parentHref: "/danh-muc/thoi-su",
    title: "GIÁO HỘI CÔNG GIÁO",
    articles: [
      {
        slug: "giam-muc-truyen-chuc",
        title:
          "Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” truyền chức",
        image: main1,
        date: "22/10/2026",
        excerpt:
          "Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam.",
      },
      {
        slug: "thanh-le-hau-hoa",
        title: "Thánh lễ tạ ơn và công bố thành lập Giáo xứ Hậu Hòa",
        image: main4,
        date: "19/10/2026",
        excerpt: "Cộng đoàn Giáo xứ Hậu Hòa vừa được công bố thành lập.",
      },
      {
        slug: "sinh-hoat-gia-dinh",
        title: "Chương trình sinh hoạt gia đình Chúa bữa nay",
        image: tab19,
        date: "17/10/2026",
        excerpt:
          "Sinh hoạt gia đình giúp các gia đình cùng gắn kết trong Chúa.",
      },
    ],
  },

  // ============ SUY NIỆM ============
  "suy-tu-chia-se": {
    parent: "Suy niệm",
    parentHref: "/danh-muc/suy-niem",
    title: "SUY TƯ – CHIA SẺ",
    articles: [
      {
        slug: "hoc-theo-thanh-teresa",
        title:
          "Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa: Chương mở đầu - Giới thiệu",
        image: tab13,
        date: "14/10/2026",
        excerpt:
          "Nếu bạn là bậc cha mẹ, bạn cũng có thể hữu ích trong việc giáo dục con cái thông qua những câu chuyện về cô bé Têrêsa.",
      },
      {
        slug: "hoi-dap-duc-tin",
        title: "Hỏi đáp: Đức tin và đời sống hằng ngày",
        image: tab15,
        date: "12/10/2026",
        excerpt:
          "Một số câu hỏi thường gặp của giáo dân về đức tin và đời sống.",
      },
      {
        slug: "ghi-chu-tin-ly",
        title:
          "Ghi chú tín lý của Bộ Giáo lý Đức tin về sự cộng tác của Đức Maria",
        image: tab14,
        date: "13/10/2026",
        excerpt:
          "Trong công trình cứu độ, Đức Maria có sự cộng tác đặc biệt với các Đấng Kitô.",
      },
    ],
  },
  "suy-niem-hang-ngay": {
    parent: "Suy niệm",
    parentHref: "/danh-muc/suy-niem",
    title: "SUY NIỆM HẰNG NGÀY",
    articles: [
      {
        slug: "loi-chua-1",
        title:
          "Thứ Ba trong Tuần XXVIII Thường niên: Lời Chúa dạy về sự bền chí",
        image: tab16,
        date: "11/10/2026",
        excerpt:
          "Tin Mừng hôm nay nhắc nhở mỗi người giữ lòng kiên trì trong sự gọi.",
      },
      {
        slug: "loi-chua-2",
        title: "Lời Chúa trong Tuần XXVIII Thường niên",
        image: tab17,
        date: "10/10/2026",
        excerpt: "Mỗi ngày trong tuần, bạn có thể đọc và chiêm niệm Lời Chúa.",
      },
      {
        slug: "hoi-dap-duc-tin",
        title: "Hỏi đáp: Đức tin và đời sống hằng ngày",
        image: tab15,
        date: "12/10/2026",
        excerpt:
          "Một số câu hỏi thường gặp của giáo dân về đức tin và đời sống.",
      },
    ],
  },
  "suy-niem-chua-nhat": {
    parent: "Suy niệm",
    parentHref: "/danh-muc/suy-niem",
    title: "SUY NIỆM CHÚA NHẬT & LỄ TRỌNG",
    articles: [
      {
        slug: "loi-chua-3",
        title: "Lời Chúa Chủ nhật: Tiếng Chúa gọi ta ra rào",
        image: tab18,
        date: "09/10/2026",
        excerpt:
          "Chúa gọi mỗi người ra khỏi nơi quen thuộc để bước vào sứ điệp mới.",
      },
      {
        slug: "loi-chua-1",
        title:
          "Thứ Ba trong Tuần XXVIII Thường niên: Lời Chúa dạy về sự bền chí",
        image: tab16,
        date: "11/10/2026",
        excerpt:
          "Tin Mừng hôm nay nhắc nhở mỗi người giữ lòng kiên trì trong sự gọi.",
      },
      {
        slug: "loi-chua-2",
        title: "Lời Chúa trong Tuần XXVIII Thường niên",
        image: tab17,
        date: "10/10/2026",
        excerpt: "Mỗi ngày trong tuần, bạn có thể đọc và chiêm niệm Lời Chúa.",
      },
    ],
  },
  "guong-chung-nhan": {
    parent: "Suy niệm",
    parentHref: "/danh-muc/suy-niem",
    title: "GƯƠNG CHỨNG NHÂN",
    articles: [
      {
        slug: "ghi-chu-tin-ly",
        title:
          "Ghi chú tín lý của Bộ Giáo lý Đức tin về một số tướng hiệu liên quan đến sự cộng tác của Đức Maria",
        image: tab14,
        date: "13/10/2026",
        excerpt:
          "Trong công trình cứu độ, Đức Maria có sự cộng tác đặc biệt với các Đấng Kitô.",
      },
      {
        slug: "hoc-theo-thanh-teresa",
        title:
          "Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa: Chương mở đầu",
        image: tab13,
        date: "14/10/2026",
        excerpt:
          "Gương sống của Thánh Têrêsa là bài học cho mọi người về lòng khiêm nhường.",
      },
      {
        slug: "thanh-ca-muc-vu-xu-niem-02",
        title: "Thánh ca Mục vụ - Xuân niên: Lòng ta hân hoan",
        image: tab16,
        date: "11/10/2026",
        excerpt: "Bài hát mừng Chúa trong ngày Phục Sinh.",
      },
    ],
  },
  // ============ GIÁO HẠT - GIÁO XỨ ============
  "giao-hat-hoi-yen": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Hội Yên",
    articles: [],
    image: tab1,
  },
  "giao-hat-chinh-toa-xa-doai": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Chính tòa Xã Đoài",
    articles: [],
    image: tab2,
  },
  "giao-hat-cua-lo": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Cửa Lò",
    articles: [],
    image: tab4,
  },
  "giao-hat-ke-dua": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Kẻ Dừa",
    articles: [],
    image: tab5,
  },
  "giao-hat-dong-thap": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Đông Tháp",
    articles: [],
    image: tab7,
  },
  "giao-hat-bot-da": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Bột Đà",
    articles: [],
    image: tab8,
  },
  "giao-hat-vang-mai": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Vàng Mai",
    articles: [],
    image: tab9,
  },
  "giao-hat-cau-ram": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Cầu Rầm",
    articles: [],
    image: tab13,
  },
  "giao-hat-thuan-nghia": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Thuận Nghĩa",
    articles: [],
    image: tab14,
  },
  "giao-hat-quy-hau": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Quy Hậu",
    articles: [],
    image: tab15,
  },
  "giao-hat-bao-nham": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Bảo Nham",
    articles: [],
    image: tab16,
  },
  "giao-hat-nhan-hoa": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Nhân Hòa",
    articles: [],
    image: tab17,
  },
  "giao-hat-van-loc": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Vạn Lộc",
    articles: [],
    image: tab18,
  },
  "giao-hat-phu-quy": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Phủ Quỳ",
    articles: [],
    image: tab19,
  },
  "giao-hat-trang-nua": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Trang Nứa",
    articles: [],
    image: main1,
  },
  "giao-hat-dua-lang": {
    parent: "Giáo hạt - Giáo xứ",
    parentHref: "/danh-muc/giao-hat-giao-xu",
    title: "Giáo hạt Dừa Lãng",
    articles: [],
    image: main2,
  },
};
