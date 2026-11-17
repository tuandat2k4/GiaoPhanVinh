import Image, { StaticImageData } from "next/image";
import Link from "next/link";

const GiaoHatList = ({
  giaoHat,
  logo,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  giaoHat: any[];
  logo: string | StaticImageData;
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
      {giaoHat.map((item) => (
        <Link
          key={item.slug}
          href={`/tin-tuc/${item.slug}`}
          className="bg-white p-3 flex flex-col items-center text-center gap-2 hover:cursor-pointer"
        >
          <div className="relative w-50 h-50 overflow-hidden ">
            <Image
              src={logo}
              alt={item.name}
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>
          <div className="text-sm font-bold">{item.name}</div>
        </Link>
      ))}
    </div>
  );
};

export default GiaoHatList;
