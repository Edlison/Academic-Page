import Link from "next/link";

import { SITE_TITLE } from "@/lib/config";

import { Menus } from "./menus";

export function Header() {
  return (
    <header className="sticky z-50 top-0 bg-white/80 backdrop-blur-xl transition-all select-none">
      <div className="flex flex-row gap-8 items-center justify-between max-w-screen-lg mx-auto h-24 px-4 sm:px-6">
        <Link className="text-xl font-black tracking-[0.01em] text-black focus-visible:underline" href="/">
          {SITE_TITLE}
        </Link>
        <Menus />
      </div>
    </header>
  );
}
