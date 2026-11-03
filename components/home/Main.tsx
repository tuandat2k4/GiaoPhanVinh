"use client";

import caopho from "../../public/cao-pho.webp";
import tab12 from "../../public/tab-12.webp";
import tab9 from "../../public/tab-9.webp";

import Sub from "./Sub";
import Detail from "./Detail";

const Main = () => {
  return (
    <div className="bg-[#eaeaea] px-3 md:pl-10 md:pr-10 mt-[-20px] flex-1">
      <Sub />

      <Detail
        img={caopho}
        title={"VĂN PHÒNG TGM - CÁC BAN MỤC VỤ"}
        subTitle="Cáo phó: Ông cố Carôlô Nguyễn Đình Lịch (Thân phụ của Linh mục Giuse Nguyễn Đình Khấn)"
        subTitle2="Cáo phó: Ông cố Carôlô Nguyễn Đình Lịch (Thân phụ của Linh mục Giuse Nguyễn Đình Khấn)"
        rightTitle="Sống Đạo & Loan Báo Tin Mừng"
      />
      <Detail
        img={tab12}
        title={"ĐỜI SỐNG MỤC VỤ"}
        subTitle="Giáo xứ Song Ngọc : Đức Cha Phụ tá Phêrô Nguyễn Văn Viên chủ sự thánh lễ ban bí tích Thêm sức trong Tuần chầu lượt"
        subTitle2="Vào lúc 8 giờ ngày 17/10/2026, sáng thứ Bảy trong những ngày cao điểm Tuần Chầu lượt, Đức Giám mục phụ tá Phêrô Nguyễn Văn Viên đã viếng thăm và chủ sự thánh lễ và ban bí tích thêm sức cho 67 em thiếu niên trong giáo xứ. Đồng tế thánh lễ với Đức Cha Phêrô có cha Quản xứ Phêrô Đinh Bạt Song cùng quý cha, quý tu sĩ nam nữ và cộng đoàn giáo xứ Song Ngọc."
        rightTitle="Văn Phòng Tòa Giám Mục"
      />
      <Detail
        img={tab9}
        title={"GIÁO HỘI CÔNG GIÁO"}
        subTitle="Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” Giáo phái Old Roman Catholic truyền chức"
        subTitle2="WHĐ (22/10/2026) – Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam về việc xuất hiện thông tin ông Vũ Minh Hùng, được cho là “giám mục” do giáo phái Old Roman Catholic Church truyền chức."
        rightTitle="Văn Phòng Tòa Giám Mục"
      />
      <Detail
        img={tab9}
        title={"GIÁO HỘI CÔNG GIÁO"}
        subTitle="Văn phòng Hội đồng Giám mục Việt Nam thông cáo về “giám mục” Giáo phái Old Roman Catholic truyền chức"
        subTitle2="WHĐ (22/10/2026) – Sau đây là nguyên văn thông cáo của Văn phòng Hội đồng Giám mục Việt Nam về việc xuất hiện thông tin ông Vũ Minh Hùng, được cho là “giám mục” do giáo phái Old Roman Catholic Church truyền chức."
        rightTitle="Văn Phòng Tòa Giám Mục"
        leftContinue={
          <div className="flex gap-2 justify-around whitespace-nowrap ml-[-200px] ">
            <div>Giáo hội hoàn vũ</div>
            <div>Giáo hội Việt Nam</div>
            <div>Người CGVN tại hải ngoại</div>
          </div>
        }
      />
      <Detail
        img={tab9}
        title={"TÀI LIỆU, SƯU KHẢO - HỎI ĐÁP"}
        subTitle="Học theo Thánh Têrêsa, Bông Hoa Nhỏ khôn ngoan của Thiên Chúa: Chương mở đầu - Giới thiệu"
        subTitle2="Nếu bạn là bậc cha mẹ, bạn cũng có thể hữu ích trong việc giáo dục con cái. Những câu chuyện về cô bé Têrêsa sẽ khơi gợi cảm hứng và thôi thúc con cái bạn khi các em lớn lên và trưởng thành trong đời sống đức tin của chính mình."
        rightTitle="Trung Tâm Hành Hương Trại Giáo"
      />
    </div>
  );
};

export default Main;
