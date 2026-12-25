import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, Great_Vibes, Lato } from "next/font/google";
import { weddingConfig } from "@/config/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${weddingConfig.bride.firstName} & ${weddingConfig.groom.firstName} | Wedding Invitation`,
  description: `Together with their families, ${weddingConfig.bride.fullName} and ${weddingConfig.groom.fullName} joyfully invite you to celebrate their wedding on ${weddingConfig.displayDate} in ${weddingConfig.venue.city}.`,
  openGraph: {
    title: `${weddingConfig.bride.firstName} & ${weddingConfig.groom.firstName} — Wedding Invitation`,
    description: `Join us on ${weddingConfig.displayDate} at ${weddingConfig.venue.name}.`,
    type: "website",
    images: [{ url: weddingConfig.heroPhoto, width: 1200, height: 630, alt: "Wedding Invitation" }],
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='32' fill='%2371816A'/><circle cx='32' cy='32' r='28' fill='none' stroke='%23D9C6A5' stroke-width='2'/><text x='32' y='40' text-anchor='middle' font-family='Georgia, serif' font-size='22' fill='%23FFFDF8'>A%26V</text></svg>",
      },
    ],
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
      className={`${cormorant.variable} ${playfair.variable} ${greatVibes.variable} ${lato.variable} scroll-smooth`}
    >
      <body className="bg-[#F5F0E6] text-[#344333] font-sans antialiased overflow-x-hidden selection:bg-[#71816A] selection:text-[#FFFDF8]">
        {children}
      </body>
    </html>
  );
}
