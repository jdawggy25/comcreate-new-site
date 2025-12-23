import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ComCreate | Full-Service Digital Agency in San Diego",
  description:
    "ComCreate is a full-service digital agency specializing in web design, SEO, paid advertising, branding, and custom applications. We help businesses grow through strategic digital solutions.",
  keywords: [
    "digital agency",
    "web design",
    "SEO",
    "San Diego",
    "marketing agency",
    "branding",
    "web development",
  ],
  authors: [{ name: "ComCreate" }],
  openGraph: {
    title: "ComCreate | Full-Service Digital Agency",
    description:
      "We build digital experiences that drive growth. Web design, SEO, ads, branding, and custom applications.",
    url: "https://comcreate.org",
    siteName: "ComCreate",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ComCreate | Full-Service Digital Agency",
    description:
      "We build digital experiences that drive growth. Web design, SEO, ads, branding, and custom applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans antialiased noise-overlay`}>
        <SmoothScrollProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
