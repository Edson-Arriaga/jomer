import type { Metadata } from "next";
import { Sulphur_Point } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QueryProvider from "@/components/providers/QueryProvider";

const sulphurPoint = Sulphur_Point({
  weight: ["300", "400", "700"],
  variable: "--font-sulphur-point",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jomer",
  description: "Jewelry web app",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${sulphurPoint.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col justify-between">
        <QueryProvider>
          <Header />
          {children}
          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}