import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Help Chai Heal | Donate for Her Recovery",
  description:
    "Chai is a 1.5-year-old mother dog recovering from serious injuries. Your donation helps her get 24/7 care in Lucknow. Scan UPI QR to donate.",
  openGraph: {
    title: "Help Chai Heal | Donate for Her Recovery",
    description:
      "A small help can save her. Support Chai's treatment and recovery.",
    images: ["https://i.ibb.co/W4WgzwfT/thumbnail-profile.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
