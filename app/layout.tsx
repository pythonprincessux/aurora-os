import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
  title: "Aurora OS — Kiara McRae",
  description: "Where design meets intelligence. A cinematic portfolio by Kiara McRae.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-gradient-to-b from-[#0b0b0b] via-black to-[#120a00] text-zinc-100 min-h-screen antialiased selection:bg-amber-400/30">
        {children}
      </body>
    </html>
  );
}