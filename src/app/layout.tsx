import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "800"] });

const description =
  "Senior Lead Full Stack Engineer in Dubai. I lead engineering for infithra, a cloud HR and payroll platform: Node.js microservices, PostgreSQL, Redis, AWS, Angular and Next.js.";

export const metadata: Metadata = {
  title: "Amanulla A · Senior Lead Full Stack Engineer",
  description,
  keywords: ["Amanulla A", "Senior Lead Full Stack Engineer", "Node.js", "Dubai", "Next.js", "Angular", "PostgreSQL", "AWS", "Tech Lead"],
  openGraph: {
    title: "Amanulla A · Senior Lead Full Stack Engineer",
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${display.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
