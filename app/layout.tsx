import type { Metadata, Viewport } from "next";
import { Poppins, Raleway, Roboto } from "next/font/google";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ScrollTop from "./components/ScrollTop";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const TITLE = "Du học Mỹ, Canada, Úc – Học bổng, IELTS, Visa | EBS Sài Gòn";
const OG_IMAGE = {
  url: "/assets/img/thumbnail.png",
  type: "image/png",
  width: 1731,
  height: 909,
  alt: "EBS Sài Gòn - Du học Mỹ, Canada, Úc, học bổng, luyện thi và visa",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ebsaigon.com"),
  title: { default: TITLE, template: "%s | EBS Sài Gòn" },
  description:
    "EBS Sài Gòn: tư vấn du học Mỹ, Canada, Úc; apply học bổng các nước; dạy IELTS, TOEFL, PTE và hỗ trợ hồ sơ visa. Lộ trình 1:1 tại TP.HCM. Hotline 0987.765.646.",
  keywords: [
    "du học",
    "tư vấn du học",
    "du học Mỹ",
    "du học Canada",
    "du học Úc",
    "học bổng du học",
    "luyện thi IELTS",
    "luyện thi TOEFL",
    "luyện thi PTE",
    "visa Mỹ",
    "visa Canada",
    "visa Úc",
    "tư vấn du học TP.HCM",
    "EBS Sài Gòn",
  ],
  authors: [{ name: "EBS Sài Gòn" }],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  alternates: {
    canonical: "/",
    languages: { vi: "/", "x-default": "/" },
  },
  openGraph: {
    locale: "vi_VN",
    type: "website",
    title: TITLE,
    description:
      "Một đầu mối cho cả hành trình du học Mỹ, Canada, Úc: chọn trường, apply học bổng, luyện IELTS, TOEFL, PTE và làm hồ sơ visa cùng EBS Sài Gòn.",
    url: "/",
    siteName: "EBS Sài Gòn",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Du học Mỹ, Canada, Úc; học bổng; IELTS, TOEFL, PTE và visa, tất cả cùng EBS Sài Gòn.",
    images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${roboto.variable} ${poppins.variable} ${raleway.variable} scroll-smooth`}
      // Lets Next.js turn smooth scrolling off while it jumps to the top on navigation.
      data-scroll-behavior="smooth"
    >
      <body className="bg-white font-sans text-base leading-normal text-default antialiased">
        <Header />
        {children}
        <Footer />
        <ScrollTop />
      </body>
    </html>
  );
}
