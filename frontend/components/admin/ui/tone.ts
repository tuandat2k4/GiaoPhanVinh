export const tone = {
  blue: "bg-[#e8f2ff] text-[#367bd2]",
  green: "bg-[#e4f7ee] text-[#159768]",
  orange: "bg-[#fff2df] text-[#d28a18]",
  purple: "bg-[#f0eaff] text-[#8058cb]",
  gray: "bg-[#eef1f5] text-[#748197]",
  red: "bg-[#fdeaea] text-[#d9534f]",
  teal: "bg-admin-teal-soft text-admin-teal-dark",
} as const;

export type Tone = keyof typeof tone;
