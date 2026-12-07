import Image from "next/image";

const AuthBranding = () => (
  <div className="relative hidden w-[45%] flex-col justify-between overflow-hidden bg-admin-teal-dark p-10 lg:flex xl:p-14">
    
    <Image
      src="/main-1.webp"
      alt="Nhà thờ chính toà Giáo phận Vinh"
      fill
      priority
      sizes="45vw"
      className="object-cover animate-kenburns"
    />

    
    <div className="absolute inset-0 bg-gradient-to-br from-admin-teal-dark/95 via-admin-teal-dark/85 to-admin-teal-dark/65" />

    
    <div className="relative flex items-center gap-4">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/95">
        <Image
          src="/logo.webp"
          alt="Logo Giáo phận Vinh"
          width={44}
          height={44}
          className="h-11 w-11 object-contain"
        />
      </span>

      <div>
        <p className="m-0 text-lg font-extrabold tracking-wide text-white">
          GIÁO PHẬN VINH
        </p>
        <p className="m-0 mt-0.5 text-xs text-white/70">
          HỆ THỐNG QUẢN TRỊ NỘI DUNG
        </p>
      </div>
    </div>

    
    <div className="relative">
      <h2 className="m-0 text-4xl font-extrabold text-white">Cổng quản trị</h2>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
        Quản lý và điều hành nội dung website Giáo phận Vinh.
      </p>
    </div>

    
    <p className="relative m-0 text-xs text-white/60">© 2026 Giáo phận Vinh</p>
  </div>
);

export default AuthBranding;
