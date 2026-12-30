import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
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
    "Personal portfolio foundation for Sarra Mrabet, Software Engineer and Full-Stack Developer. Design system, typography, and layout prototype with placeholder content.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-midnight font-sans text-ivory antialiased">
        {children}
      </body>
    </html>
  );
}
