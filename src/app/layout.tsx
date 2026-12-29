import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarra Mrabet — Software Engineer & Full-Stack Developer",
  description:
    "Editorial portfolio foundation for Sarra Mrabet, Software Engineer and Full-Stack Developer. Visual identity, typography, and layout prototype with placeholder content.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-ivory font-sans text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
