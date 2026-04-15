import type { Metadata } from "next";
import "./globals.css";

// ===== SEO & Meta Verileri =====
export const metadata: Metadata = {
  title: "Selçuk TÜME | Bağlantılar",
  description:
    "Selçuk TÜME resmi bağlantı sayfası. Takımımıza katılın, bizi sosyal medyada takip edin!",
  keywords: ["Selçuk", "TÜME", "mühendislik", "teknoloji", "takım"],
  openGraph: {
    title: "Selçuk TÜME | Bağlantılar",
    description:
      "Selçuk TÜME resmi bağlantı sayfası.",
    type: "website",
  },
};

// ===== Kök Layout Bileşeni =====
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
