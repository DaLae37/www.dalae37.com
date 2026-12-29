import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { BackToTop } from "@/components/back-to-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/config/site";
import { resourceUrl } from "@/lib/resource";

const notoSansKr = Noto_Sans_KR({
  weight: "variable",
  display: "swap",
  preload: false,
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  icons: { icon: resourceUrl("/logo/dl-logo.png") },
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: resourceUrl("/logo/dl-logo.png"), width: 512, height: 512 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html id="top" lang="ko" className={notoSansKr.variable}>
      <body>
        <a className="skip-link" href="#main">본문 바로가기</a>
        <SiteHeader />
        <main className="site-main" id="main" tabIndex={-1}>
          <div className="site-main-content">{children}</div>
          <BackToTop />
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
