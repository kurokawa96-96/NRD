import type { Metadata } from "next";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "NRD | Neural Reward Design",
  description: "人と自分を理解する、新しい視点。",
};

// next/font/google の代わりに、ブラウザが直接 Google Fonts を読み込む方式。
// 既存の CSS 変数名（--font-noto-sans-jp / --font-noto-serif-jp）はそのまま維持。
const fontVars = {
  "--font-noto-sans-jp": '"Noto Sans JP", sans-serif',
  "--font-noto-serif-jp": '"Noto Serif JP", serif',
} as React.CSSProperties;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;600;700&family=Noto+Serif+JP:wght@400;600;700&display=swap"
        />
      </head>
      <body style={fontVars}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
