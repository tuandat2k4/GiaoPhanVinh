import Image, { StaticImageData } from "next/image";
import React from "react";
import { menuItems } from "@/data/client/news.data";
import { VanPhongTgm } from "@/components/client/common/Sidebar";

const Detail = ({
  img,
  title,
  subTitle,
  subTitle2,
  rightTitle,
  leftContinue = "Xem tất cả",
}: {
  img: StaticImageData | string;
  title: string;
  subTitle: string;
  subTitle2: string;
  rightTitle: string;
  leftContinue?: React.ReactNode;
}) => {
  return (
    <div className="flex flex-col md:flex-row mt-4 gap-4 ">
      {/* left */}
      <div className="w-full md:w-[76%] h-auto md:h-150 bg-white mt-[10px] rounded-xl relative">
        <div className="flex justify-between p-3">
          <div className="font-extrabold text-[#04696C] whitespace-nowrap">
            {title}
          </div>
          <div className="h-1 md:ml-125 text-sm hover:cursor-pointer">
            {leftContinue}
          </div>
        </div>
        <div className="h-0.5 bg-[#04696C]"></div>
        <div className="flex flex-col md:flex-row p-3 gap-2 ">
          <div className="w-full md:w-2/3">
            <div>
              <Image
                src={img}
                alt="img"
                width={250}
                height={250}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-bold mb-[-20px] mt-3">{subTitle}</div>
              <br></br>
              <div className="line-clamp-4">{subTitle2}</div>
            </div>
          </div>
          <div className="w-full md:w-1/3 h-auto md:h-110 overflow-auto scroll-smooth scrollbar-none">
            <div className="flex gap-0.5 mb-2 font-bold">
              <div className="flex flex-wrap gap-1 ">
                {menuItems.map((item) => (
                  <div key={item.title} className="flex">
                    <div className="w-1/3 mr-0.1 ">
                      <Image
                        src={item.img}
                        alt={item.title}
                        width={130}
                        height={80}
                        className="rounded-xl"
                      />
                    </div>
                    <div className="w-2/3 line-clamp-3 h-15  ml-1 text-sm">
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* right */}
      <div className="w-full md:w-[24%] h-auto md:h-150 mt-[10px] rounded-xl hover:cursor-pointer">
        <VanPhongTgm title={rightTitle} />
      </div>
    </div>
  );
};

export default Detail;
