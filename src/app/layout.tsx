import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteTitle = "129 Whiskk Avenue | Luxury Café Experience";
const siteDescription =
  "Experience Café Luxury Like Never Before. Crafted coffee, gourmet bites, artisanal desserts, and unforgettable ambience at 129 Whiskk Avenue, Chhatrapati Sambhajinagar.";

// Favicon, icon.svg, apple-icon.png and opengraph-image.png live in src/app
// and are wired into <head> automatically by Next.js file conventions.
export const metadata: Metadata = {
  metadataBase: new URL("https://whiskk-avenue.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  applicationName: "129 Whiskk Avenue",
  keywords: [
    "129 Whiskk Avenue",
    "luxury café",
    "Chhatrapati Sambhajinagar café",
    "Aurangabad café",
    "artisanal desserts",
    "coffee",
    "wood fired pizza",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "129 Whiskk Avenue",
    title: siteTitle,
    description: siteDescription,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
