import Link from "next/link";

const Breadcrumb = ({
  title,
  parent,
  parentHref,
}: {
  title: string;
  parent?: string;
  parentHref?: string;
}) => (
  <div className="flex items-center gap-2 text-xs py-3">
    <Link href="/" className="hover:text-[#04696C]">
      🏠 Home
    </Link>
    <span className="text-gray-300">›</span>
    {parent && parentHref && (
      <>
        <Link href={parentHref} className="hover:text-[#04696C]">
          {parent}
        </Link>
        <span className="text-gray-300">›</span>
      </>
    )}
    <span className="text-[#04696C] font-bold">{title}</span>
  </div>
);

export default Breadcrumb;
