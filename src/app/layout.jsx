import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { CONTENT } from "@/data/content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: `Happy Birthday, ${CONTENT.herShort} 🎂`,
  description: `A birthday surprise for ${CONTENT.her} · ${CONTENT.birthdayLabel}.`,
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#240917",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="lock">{children}</body>
    </html>
  );
}
