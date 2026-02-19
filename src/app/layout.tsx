import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Josue Exposito Acosta | Senior Full Stack Developer",
  description:
    "Portfolio of Josue Exposito Acosta - Senior Full Stack Developer & Web Solutions Architect with 15+ years of experience building enterprise web applications.",
  keywords: [
    "Full Stack Developer",
    "Web Solutions Architect",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Spring Boot",
  ],
  openGraph: {
    title: "Josue Exposito Acosta | Senior Full Stack Developer",
    description:
      "15+ years building high-performance enterprise web applications",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
