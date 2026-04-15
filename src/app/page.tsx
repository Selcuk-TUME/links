"use client";

/**
 * Selçuk TÜME Linktree Bağlantı Sayfası
 * ========================================
 * Bu sayfa, takımın tüm sosyal medya ve iletişim bağlantılarını
 * tek bir modern arayüzde toplayan Linktree benzeri bir sayfadır.
 *
 * Yeni bağlantı eklemek için `LINKS` dizisine yeni bir obje ekleyin.
 *
 * @author Selçuk TÜME Ekibi
 * @version 1.0.0
 */

import Image from "next/image";
import { ClipboardList, ExternalLink } from "lucide-react";
import { type ReactNode } from "react";

// ===== Özel SVG İkon Bileşenleri =====
// (lucide-react'te bulunmayan marka ikonları)

/** Instagram SVG İkonu */
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

/** LinkedIn SVG İkonu */
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ===== Bağlantı Tipi Tanımı =====
interface LinkItem {
  /** Butonda gösterilecek başlık */
  title: string;
  /** Yönlendirilecek URL */
  url: string;
  /** İkon bileşeni render fonksiyonu */
  renderIcon: (className: string) => ReactNode;
  /** Butonun arka plan gradient renkleri (Tailwind CSS) */
  gradient: string;
  /** Hover durumundaki gölge rengi (Tailwind CSS) */
  hoverShadow: string;
  /** Kısa açıklama */
  description: string;
}

// ===================================================================
// 📌 BAĞLANTILAR DİZİSİ
// Yeni link eklemek için bu diziye yeni bir obje eklemeniz yeterli.
// ===================================================================
const LINKS: LinkItem[] = [
  {
    title: "Üyelik Başvuru Formu",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSeJx0UnQ5TlKlTvnm6l4myq7bxz3Gm96ybTbINIBhqI7Y583w/viewform",
    renderIcon: (cls) => <ClipboardList className={cls} strokeWidth={2} />,
    gradient: "from-emerald-500 to-green-600",
    hoverShadow: "hover:shadow-emerald-500/40",
    description: "Takımımıza katılmak için başvurun",
  },
  {
    title: "Instagram",
    url: "https://www.instagram.com/selcuktume/",
    renderIcon: (cls) => <InstagramIcon className={cls} />,
    gradient: "from-pink-500 to-rose-600",
    hoverShadow: "hover:shadow-pink-500/40",
    description: "Bizi Instagram'da takip edin",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/company/tumeorgtr/",
    renderIcon: (cls) => <LinkedInIcon className={cls} />,
    gradient: "from-blue-500 to-indigo-600",
    hoverShadow: "hover:shadow-blue-500/40",
    description: "Profesyonel ağımıza bağlanın",
  },
];

// ===== Takım Bilgileri =====
const TEAM_NAME = "Selçuk TÜME";

// ===== Ana Sayfa Bileşeni =====
export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* ===== Arka Plan Gradient ===== */}
      <div className="fixed inset-0 -z-10">
        {/* Ana gradient katmanı */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-white" />

        {/* Dekoratif dairesel gradientler */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-green-200/50 to-emerald-300/30 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-gradient-to-bl from-emerald-200/40 to-green-100/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 w-72 h-72 rounded-full bg-gradient-to-tr from-green-100/50 to-emerald-200/30 blur-3xl" />

        {/* İnce ızgara deseni */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(22, 163, 74, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(22, 163, 74, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ===== İçerik Container ===== */}
      <div className="relative flex flex-col items-center justify-center min-h-screen px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md mx-auto">
          {/* ===== Logo & Takım İsmi ===== */}
          <header className="text-center mb-10 animate-fade-in-up">
            {/* Dairesel Logo Alanı */}
            <div className="relative inline-block mb-6">
              {/* Parlayan halka efekti */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 animate-pulse-ring" />

              {/* Logo container */}
              <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-green-500 to-emerald-700 p-[3px] animate-float">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <Image
                    src="/logo.jpeg"
                    alt="Selçuk TÜME Logo"
                    width={112}
                    height={112}
                    className="w-full h-full object-cover rounded-full"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Takım İsmi */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {TEAM_NAME}
            </h1>

            {/* Ayırıcı çizgi */}
            <div className="mt-5 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-green-400 to-emerald-500" />
          </header>

          {/* ===== Bağlantı Butonları ===== */}
          <nav
            className="flex flex-col gap-4"
            aria-label="Sosyal medya bağlantıları"
          >
            {LINKS.map((link, index) => {
              // Her butona sıralı animasyon gecikmesi
              const staggerClass = `stagger-${index + 1}`;

              return (
                <a
                  key={link.title}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`link-${link.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`
                    group relative opacity-0 animate-fade-in-up ${staggerClass}
                    block w-full rounded-2xl
                    bg-white/80 backdrop-blur-sm
                    border border-white/60
                    shadow-lg shadow-gray-200/50
                    ${link.hoverShadow}
                    hover:shadow-2xl hover:-translate-y-1
                    transition-all duration-300 ease-out
                    p-4 sm:p-5
                  `}
                >
                  {/* Hover'da görünen gradient arka plan */}
                  <div
                    className={`
                      absolute inset-0 rounded-2xl opacity-0 
                      bg-gradient-to-r ${link.gradient}
                      group-hover:opacity-100
                      transition-opacity duration-300
                    `}
                  />

                  {/* Shimmer efekti */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />

                  {/* Buton içeriği */}
                  <div className="relative flex items-center gap-4">
                    {/* İkon */}
                    <div
                      className={`
                        flex-shrink-0 w-11 h-11 rounded-xl
                        bg-gradient-to-br ${link.gradient}
                        flex items-center justify-center
                        shadow-md
                        group-hover:bg-white/20 group-hover:shadow-none
                        transition-all duration-300
                      `}
                    >
                      {link.renderIcon(
                        "w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110"
                      )}
                    </div>

                    {/* Başlık & Açıklama */}
                    <div className="flex-1 min-w-0">
                      <h2 className="text-base font-semibold text-gray-800 group-hover:text-white transition-colors duration-300 truncate">
                        {link.title}
                      </h2>
                      <p className="text-xs text-gray-500 group-hover:text-white/80 transition-colors duration-300 truncate">
                        {link.description}
                      </p>
                    </div>

                    {/* Ok ikonu */}
                    <ExternalLink
                      className="flex-shrink-0 w-4 h-4 text-gray-400 group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </div>
                </a>
              );
            })}
          </nav>

          {/* ===== Alt Bilgi (Footer) ===== */}
          <footer className="mt-12 text-center opacity-0 animate-fade-in-up stagger-4">
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} {TEAM_NAME} • Tüm hakları saklıdır.
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}
