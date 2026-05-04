import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { FloatingWhatsApp, Footer, Navbar } from "@/components/site";
import { Providers } from "@/components/providers";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kbcollection.example"),
  title: {
    default: "KB Collection | Premium Ladies & Kids Footwear",
    template: "%s | KB Collection",
  },
  description:
    "Luxury footwear storefront for ladies and kids shoes and sandals, built with Next.js and Google Sheets.",
  openGraph: {
    title: "KB Collection",
    description:
      "Premium fashion-led footwear shopping experience for ladies and kids.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </Providers>
      </body>
    </html>
  );
}
