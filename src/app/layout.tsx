import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Suspense } from "react";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Interior Design by ${site.designer}`,
    template: `%s — ${site.name}`,
  },
  description: `${site.name} is the interior design studio of ${site.designer}, creating residential and commercial spaces.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jost.variable} antialiased`}
    >
      <body className="font-sans">
        <MotionProvider>
          <Suspense>
            <Navbar />
          </Suspense>
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
