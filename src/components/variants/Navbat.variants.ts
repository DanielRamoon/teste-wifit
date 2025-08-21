import { tv } from "tailwind-variants";

export const header = tv({
  base: "w-full max-w-[1090px] h-[88px] flex items-center justify-between px-4 py-6 bg-[rgba(47,46,65,1)] text-white mx-auto",
});

export const logo = tv({
  base: "font-sans font-bold text-[20px] leading-none tracking-normal ml-[15px] md:ml-0",
});

export const cartContainer = tv({
  base: "flex items-center justify-between cursor-pointer mr-[15px] md:mr-0 w-[125px]",
});

export const cartText = tv({
  base: "flex flex-col text-right leading-tight relative right-4",
});

export const cartTitle = tv({
  base: "font-sans font-normal text-[14px] hidden [@media(min-width:640px)]:block",
});

export const cartCount = tv({
  base: "font-sans font-semibold text-[12px]",
});
