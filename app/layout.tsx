import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { ShopCartProvider } from "@/components/shop-cart";
import { brand, siteOrigin } from "@/content/site-data";

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: `${brand.name} | Stronger communities, brighter futures`,
    template: `%s | ${brand.name}`,
  },
  description:
    `${brand.name} works alongside local communities to expand access to learning, nutritious food and essential care.`,
  openGraph: {
    title: `${brand.name} | Stronger communities, brighter futures`,
    description: "Local action. Lasting change.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top" className={`${caveat.variable} font-title`}>
        <SiteHeader />
        <ShopCartProvider><main>{children}</main></ShopCartProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
