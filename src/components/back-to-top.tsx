"use client";

import { usePathname } from "next/navigation";
import { ArrowIcon } from "@/components/icons";

export function BackToTop() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return (
    <div className="main-back-to-top">
      <a className="back-to-top" href="#top" aria-label="페이지 맨 위로 이동">
        <ArrowIcon />
      </a>
    </div>
  );
}
