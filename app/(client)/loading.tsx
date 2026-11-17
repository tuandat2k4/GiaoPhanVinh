import Image from "next/image";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="rounded-xl bg-white/80 p-6 shadow-lg">
        <Image
          src="/logo.webp"
          alt="Logo"
          width={100}
          height={100}
          className="h-auto w-24 animate-pulse"
          priority
        />
      </div>
    </div>
  );
};

export default Loading;
