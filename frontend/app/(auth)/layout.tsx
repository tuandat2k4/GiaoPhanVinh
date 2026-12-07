import Image from "next/image";

import AuthBranding from "@/components/admin/auth/AuthBranding";
import { ToastProvider } from "@/components/admin/ui/ToastProvider";

const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <ToastProvider>
    <div className="flex flex-1 flex-col overflow-x-hidden lg:flex-row">
      
      <AuthBranding />

      
      <main className="flex flex-1 items-center justify-center bg-white px-5 py-10 sm:px-8">
        <div className="w-full max-w-[400px]">
          
          <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-admin-line bg-admin-bg">
              <Image
                src="/logo.webp"
                alt="Logo Giáo phận Vinh"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
            </span>

            <div>
              <p className="m-0 text-base font-extrabold text-admin-ink">
                GIÁO PHẬN VINH
              </p>
              <p className="m-0 mt-0.5 text-[11px] text-admin-muted">
                HỆ THỐNG QUẢN TRỊ NỘI DUNG
              </p>
            </div>
          </div>

          {children}
        </div>
      </main>
    </div>
  </ToastProvider>
);

export default AuthLayout;
