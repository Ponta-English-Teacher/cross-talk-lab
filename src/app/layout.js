export const metadata = {
  title: "CrossTalk Lab — Topic Provider",
  description: "Explore everyday life across cultures.",
};

import { Inter } from "next/font/google";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-notojp",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${noto.variable}`}>
        <div className="bg-wrap">
          <div className="page-wrap">{children}</div>
        </div>
      </body>
    </html>
  );
}

