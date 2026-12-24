import type { Metadata } from "next";
import { Caveat, DM_Sans, Nunito, Rubik } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { ShopCartProvider } from "@/components/shop-cart";
import { brand, siteOrigin } from "@/content/site-data";

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800"],
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
  weight: ["400", "500", "600", "700", "800"],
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
      <body id="top" className={`${caveat.variable} ${dmSans.variable} ${nunito.variable} ${rubik.variable}`}>
        <SiteHeader />
        <ShopCartProvider><main>{children}</main></ShopCartProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
