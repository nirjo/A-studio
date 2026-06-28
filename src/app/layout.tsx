import type { Metadata } from "next";
import { Inter, Manrope, Poppins } from "next/font/google";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { brand } from "@/lib/constants";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: `${brand.name} | ${brand.tagline}`,
  description:
    "Premium custom printing for businesses, events & individuals. DTF printing, sublimation, vinyl, UV printing, corporate gifts & more. Fast 48-hour delivery.",
  keywords: [
    "DTF printing",
    "custom t-shirt printing",
    "corporate gifts",
    "business cards",
    "sublimation printing",
    "Aiel Design Printing Studio",
    "custom merchandise",
    "bulk printing",
  ],
  openGraph: {
    title: brand.name,
    description: brand.tagline,
    type: "website",
    locale: "en_IN",
    siteName: brand.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} ${manrope.variable} antialiased`}
      >
        <ThemeProvider>
          <LoadingScreen />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
