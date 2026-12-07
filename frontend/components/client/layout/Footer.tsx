import Image from "next/image";
import logo from "../../../public/logo.webp";
import group from "../../../public/group.svg";
import map from "../../../public/map-pin.svg";
import mail from "../../../public/mail.svg";
import cmate from "../../../public/C-Mate.webp";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Footer = () => {
  return (
    <div>
      <div className="bg-[#04696C] h-120 md:h-90 py-1">
        <div className="md:mr-40 md:ml-40 md:p-10 flex flex-col md:flex-row justify-between">
          <div className="text-white font-bold text-xl text-center ">
            <div>GIÁO PHẬN VINH</div>
            <div className="flex justify-center mt-5">
              <Image
                src={logo}
                alt="logo"
                height={150}
                width={150}
                className="bg-white "
              />
            </div>
          </div>
          <div className="">
            <div className="text-white font-bold text-xl text-center ">
              LIÊN HỆ
            </div>
            <div className="flex mt-5 gap-2 ml-5 md:ml-0">
              <Image
                src={group}
                alt="group"
                width={25}
                height={25}
                className="brightness-0 invert "
              />
              <div className="text-gray-300 text-center ">Giáo Phận Vinh</div>
            </div>
            <div className="flex gap-2 mt-3 ml-5 md:ml-0">
              <Image
                src={map}
                alt="map"
                width={25}
                height={25}
                className="brightness-0 invert"
              />
              <div className="text-gray-300">
                Tòa Giám mục Xã Đoài - Nghi Diên - Nghi Lộc - Nghệ An
              </div>
            </div>
            <div className="flex mt-3 gap-2 ml-5 md:ml-0">
              <Image
                src={mail}
                alt="mail"
                width={25}
                height={25}
                className="brightness-0 invert"
              />
              <div className="text-gray-300">vinhconggiao@gmail.com</div>
            </div>
            <div className="flex gap-3 items-center mt-3 md:mt-5 hover:cursor-pointer mr-2 ml-5 md:ml-0">
              <div className="text-white bg-[#1877F2] p-2 rounded-full">
                <FaFacebook size={28} />
              </div>
              <div className="text-white bg-[#FF0000] p-2 rounded-full">
                <FaYoutube size={28} />
              </div>
              <div className="text-[#E4405F] bg-white p-2 rounded-full">
                <SiGmail size={28} />
              </div>
            </div>
          </div>
        </div>
        <div className="h-px bg-white mt-2"></div>
        <div className="text-center text-white mt-4 md:mt-6 text-sm ">
          Copyright © 2026 Bản quyền thuộc về Giáo Phận Vinh
        </div>
      </div>
      <div className="bg-[#494848] h-20 flex justify-around items-center ">
        <div className=" text-sm text-gray-300">2026 © - Giáo Phận Vinh</div>
        <div className="ml-40">
          <Image src={cmate} alt="cmate" height={70} width={70} />
        </div>
      </div>
    </div>
  );
};

export default Footer;
