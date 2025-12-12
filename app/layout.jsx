import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  title: "ELV8S | Elevate Your Career",
  description: "Premier training for professionals navigating the modern workplace.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className={`${dmSans.className} antialiased font-sans bg-[#F9F8F6] text-[#1A1A1A]`}>{children}</body>
    </html>
  );
}
