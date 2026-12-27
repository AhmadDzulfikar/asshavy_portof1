import type { Metadata, Viewport } from "next";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import { InlineScript } from "@/components/ui/InlineScript";
import { profile, site } from "@/content/profile";
import { introScript } from "@/lib/intro";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

/**
 * Both families are split into more than a hundred Japanese slices per weight,
 * and preloading would fetch all of them before the page scripts. Without it,
 * the browser downloads only the Latin files that the text needs. The loader
 * waits for them, so no font swap is visible.
 */
const shippori = Shippori_Mincho({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-shippori",
  preload: false,
});

const zen = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-zen",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#140c0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${shippori.variable} ${zen.variable}`} suppressHydrationWarning>
      <body>
        <InlineScript html={introScript} />
        {children}
      </body>
    </html>
  );
}
