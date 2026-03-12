import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lochan Tea Japan",
  description: "Lochan Tea Japan - 茶葉販売管理ダッシュボード",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
