'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Lock, BookOpen, Briefcase, ShoppingBag } from 'lucide-react';

interface AuthShellProps {
  mode: 'login' | 'register';
  locale: string;
  title: string;
  subtitle: string;
  redirectQuery?: string;
  children: React.ReactNode;
}

export default function AuthShell({
  mode,
  locale,
  title,
  subtitle,
  redirectQuery = '',
  children,
}: AuthShellProps) {
  const isEn = locale === 'en';

  const highlights = [
    {
      icon: Lock,
      title: isEn ? 'Product Licenses & Downloads' : 'Lisensi Produk & Unduhan',
      desc: isEn
        ? 'Manage active software keys and download purchased digital assets anytime.'
        : 'Kelola lisensi software aktif dan unduh aset digital yang telah dibeli kapan saja.',
    },
    {
      icon: BookOpen,
      title: isEn ? 'Academy Classes & Certificates' : 'Kelas Academy & Sertifikat',
      desc: isEn
        ? 'Continue learning modules and access verified completion certificates.'
        : 'Lanjutkan materi pembelajaran dan akses sertifikat kelulusan terverifikasi.',
    },
    {
      icon: Briefcase,
      title: isEn ? 'Career Application Tracking' : 'Pantau Status Lamaran Karier',
      desc: isEn
        ? 'Submit job applications and monitor recruitment progress in one dashboard.'
        : 'Kirim lamaran posisi dan pantau tahapan seleksi langsung dari satu dashboard.',
    },
    {
      icon: ShoppingBag,
      title: isEn ? 'Order History & Support' : 'Riwayat Transaksi & Bantuan',
      desc: isEn
        ? 'Review invoices and open direct support tickets with our technical team.'
        : 'Cek riwayat pesanan dan buat tiket bantuan langsung ke tim teknis kami.',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 md:pt-28 md:pb-24 px-4 sm:px-6 md:px-8 flex items-center justify-center bg-brand-bg">
      <div className="w-full max-w-5xl rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-white dark:bg-slate-900 shadow-2xl shadow-slate-900/10 dark:shadow-black/40 grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Brand Panel */}
        <div className="lg:col-span-5 bg-[#0a192f] text-white p-8 md:p-10 lg:p-12 flex flex-col justify-between relative">
          <div className="space-y-8">
            {/* Brand Mark */}
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 bg-white">
                <Image src="/logo-round.png" alt="Diggity Logo" fill className="object-cover" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">DIGGITY</span>
            </Link>

            {/* Headline */}
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight text-white">
                {mode === 'login'
                  ? isEn
                    ? 'One account for your entire Diggity ecosystem.'
                    : 'Satu akun untuk seluruh ekosistem Diggity.'
                  : isEn
                    ? 'Build, learn, and scale with a single account.'
                    : 'Bangun, belajar, dan berkembang dalam satu akun.'}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {isEn
                  ? 'Access your software licenses, Academy courses, orders, and career applications from one unified portal.'
                  : 'Akses lisensi produk, kelas Academy, riwayat transaksi, hingga status lamaran karier dalam satu portal terpadu.'}
              </p>
            </div>

            {/* Real Capabilities List */}
            <div className="hidden lg:block divide-y divide-white/10 pt-2">
              {highlights.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-blue-300 shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-white">{item.title}</p>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Legal Links */}
          <div className="relative z-10 pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <span>CV Sinergi Cita Digital</span>
            <div className="flex items-center gap-4">
              <Link href="/terms" className="hover:text-white transition-colors">
                {isEn ? 'Terms' : 'Ketentuan'}
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                {isEn ? 'Privacy' : 'Privasi'}
              </Link>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10 md:p-12 flex flex-col justify-center">
          {/* Clean Mode Switcher */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-5 mb-7">
            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60">
              <Link
                href={`/login${redirectQuery}`}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  mode === 'login'
                    ? 'bg-white dark:bg-slate-900 text-text-main shadow-sm'
                    : 'text-text-gray hover:text-text-main'
                }`}
              >
                {isEn ? 'Sign In' : 'Masuk'}
              </Link>
              <Link
                href={`/register${redirectQuery}`}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  mode === 'register'
                    ? 'bg-white dark:bg-slate-900 text-text-main shadow-sm'
                    : 'text-text-gray hover:text-text-main'
                }`}
              >
                {isEn ? 'Create Account' : 'Daftar'}
              </Link>
            </div>
            <Link
              href="/"
              className="text-xs font-semibold text-text-gray hover:text-brand-blue transition-colors"
            >
              {isEn ? 'Back to Home' : 'Kembali ke Beranda'}
            </Link>
          </div>

          {/* Heading */}
          <div className="space-y-1.5 mb-7 text-left">
            <h1 className="text-2xl md:text-3xl font-black text-text-main tracking-tight">{title}</h1>
            <p className="text-sm text-text-gray leading-relaxed">{subtitle}</p>
          </div>

          {/* Form Content */}
          {children}
        </div>
      </div>
    </div>
  );
}
