import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/layout/floating-actions";
import { ScrollProgress } from "@/components/layout/scroll-progress";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Wheeligo | Premium Self-Drive Car Rental",
  description: "Experience luxury and freedom with Wheeligo. Premium self-drive car rentals featuring top brands like Tesla, BMW, and Porsche.",
  keywords: "car rental, self-drive, luxury cars, rent a car, Wheeligo, Tesla rental, BMW rental",
  openGraph: {
    title: "Wheeligo | Premium Self-Drive Car Rental",
    description: "Experience luxury and freedom with Wheeligo. Premium self-drive car rentals featuring top brands like Tesla, BMW, and Porsche.",
    url: "https://wheeligo.com",
    siteName: "Wheeligo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Wheeligo Premium Cars",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wheeligo | Premium Self-Drive Car Rental",
    description: "Experience luxury and freedom with Wheeligo. Premium self-drive car rentals featuring top brands like Tesla, BMW, and Porsche.",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  "name": "Wheeligo",
  "image": "https://wheeligo.com/logo.png",
  "url": "https://wheeligo.com",
  "telephone": "+91XXXXXXXXXX",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Wheeligo Street",
    "addressLocality": "Mumbai",
    "addressRegion": "MH",
    "postalCode": "400001",
    "addressCountry": "IN"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgress />
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
