import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vidya Institutions | Inspiring Minds. Empowering Futures.",
  description: "Professional training, student learning and institutional management platform."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}