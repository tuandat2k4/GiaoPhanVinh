import Image from "next/image";

const Header = () => {
  return (
    <div className="h-auto">
      <Image
        src="/header-v2.webp"
        alt="Header"
        className="w-full h-[70px] md:h-auto object-cover"
        width={1270}
        height={50}
        loading="eager"
      />
    </div>
  );
};

export default Header;
