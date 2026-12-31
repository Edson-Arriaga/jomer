import type { Metadata } from "next";
import { Sulphur_Point } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";

const sulphurPoint = Sulphur_Point({
  weight: ["300", "400", "700"],
  variable: "--font-sulphur-point",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jomer",
  description: "Jewelry web app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sulphurPoint.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
      </body>
    </html>
  );
}
