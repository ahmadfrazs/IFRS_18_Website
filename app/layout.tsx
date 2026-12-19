// The frame shared by every page: header at the top, footer at the bottom,
// and the page's own content in between.

import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "IFRS 18 Ready: moving from IAS 1",
  description:
    "A practice site to help a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

// Makes the site display at the right size on phones.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
