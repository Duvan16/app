import type { Metadata } from "next";
import { Playfair_Display, Source_Serif_4, DM_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-ui",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Oak & Barrel | Premium Dining Experience",
  description:
    "Experience refined dining where craftsmanship meets comfort. Delicious food & wonderful eating experience since 2018.",
  keywords: ["restaurant", "fine dining", "Adelaide", "oak barrel", "premium cuisine"],
  openGraph: {
    title: "The Oak & Barrel | Premium Dining Experience",
    description: "Experience refined dining where craftsmanship meets comfort.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfairDisplay.variable} ${sourceSerif.variable} ${dmSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
