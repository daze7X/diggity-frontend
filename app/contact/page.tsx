import React from 'react';
import ContactForm from '../../components/ContactForm';
import { Mail, Phone, MapPin, Clock, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { api, CompanySetting } from '../../lib/api';
import SpotlightCard from '../../components/SpotlightCard';
import { getLocaleServer } from '../../lib/locale-server';
import ScrollReveal from '../../components/ScrollReveal';

export const revalidate = 60; // Cache data for 60 seconds (ISR)

export default async function ContactPage() {
    const locale = await getLocaleServer();
    const isEn = locale === 'en';

    let settings: CompanySetting = {
        name: 'Diggity Agency',
        email: 'hello@diggity.com',
        whatsapp: '628123456789',
        address: 'Jakarta, Indonesia',
    };

    try {
        settings = await api.getCompanySettings();
    } catch (error) {
        console.error('Error fetching contact settings:', error);
    }

    const cleanWhatsapp = (settings.whatsapp || '628123456789').replace(/[^0-9]/g, '');

    return (
        <div className="min-h-screen relative pb-24 selection:bg-brand-blue/20 overflow-x-clip">
            {/* 1. HERO HEADER (Clean & Fast) */}
            <div className="bg-brand-blue dark:bg-slate-950 relative pt-32 pb-44 px-6 overflow-hidden border-b border-white/10">
                <div className="absolute top-0 right-0 w-[420px] h-[420px] bg-white/10 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[420px] h-[420px] bg-indigo-400/15 blur-[100px] rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

                <div
                    className="absolute inset-0 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 pointer-events-none"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                        backgroundSize: '64px 64px',
                    }}
                />

                <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
                    <ScrollReveal animation="fade-up" className="max-w-3xl space-y-5">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                            {isEn ? "Let's Build Something" : 'Mari Bangun Proyek'}
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">
                                {isEn ? 'Impactful Together' : 'Digital Anda Bersama'}
                            </span>
                        </h1>
                        <p className="text-base md:text-lg text-blue-100/85 font-medium max-w-2xl mx-auto leading-relaxed">
                            {isEn
                                ? 'Discuss your digital product, business software, marketing campaign, or corporate training needs directly with our consulting team.'
                                : 'Diskusikan kebutuhan produk digital, software bisnis, strategi pemasaran, atau pelatihan korporat langsung dengan tim konsultan kami.'}
                        </p>
                    </ScrollReveal>
                </div>
            </div>

            {/* 2. OVERLAPPING CONTENT (-mt-24) */}
            <div className="max-w-7xl mx-auto px-6 relative z-20 -mt-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Contact Info & Guarantees (5 cols) */}
                    <ScrollReveal
                        animation="slide-right"
                        delay={80}
                        className="lg:col-span-5 space-y-6 lg:sticky lg:top-28 text-left bg-white dark:bg-glass-bg border border-glass-border p-7 md:p-9 rounded-3xl shadow-xl"
                    >
                        <div className="space-y-2.5">
                            <h2 className="text-2xl font-black text-text-main">
                                {isEn ? 'Direct Contact & Office' : 'Kontak Langsung & Kantor'}
                            </h2>
                            <p className="text-sm text-text-gray font-medium leading-relaxed">
                                {isEn
                                    ? 'Open for companies, brands, startups, and individuals. Reach us via form or direct channels below.'
                                    : 'Terbuka untuk perusahaan, brand, UMKM, maupun perorangan. Hubungi kami lewat formulir atau kanal langsung berikut.'}
                            </p>
                        </div>

                        {/* Contact Details Cards */}
                        <div className="space-y-3.5 text-sm font-medium">
                            <a
                                href={`mailto:${settings.email}`}
                                className="block group"
                            >
                                <SpotlightCard className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-brand-bg/50 border border-glass-border group-hover:border-brand-blue/40 transition-colors">
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="w-11 h-11 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-[10px] text-text-muted font-black uppercase tracking-widest">
                                                {isEn ? 'Official Email' : 'Email Resmi'}
                                            </div>
                                            <div className="text-text-main text-sm md:text-base font-bold truncate group-hover:text-brand-blue transition-colors">
                                                {settings.email}
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-brand-blue shrink-0 transition-colors" />
                                </SpotlightCard>
                            </a>

                            <a
                                href={`https://wa.me/${cleanWhatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block group"
                            >
                                <SpotlightCard className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-brand-bg/50 border border-glass-border group-hover:border-emerald-500/40 transition-colors">
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-[10px] text-text-muted font-black uppercase tracking-widest">
                                                WhatsApp
                                            </div>
                                            <div className="text-text-main text-sm md:text-base font-bold tabular-nums group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                                +{cleanWhatsapp}
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-emerald-500 shrink-0 transition-colors" />
                                </SpotlightCard>
                            </a>

                            <SpotlightCard className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-brand-bg/50 border border-glass-border">
                                <div className="w-11 h-11 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-[10px] text-text-muted font-black uppercase tracking-widest">
                                        {isEn ? 'Office Address' : 'Alamat Kantor'}
                                    </div>
                                    <div className="text-text-main text-sm leading-relaxed font-bold">
                                        {settings.address}
                                    </div>
                                </div>
                            </SpotlightCard>

                            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-brand-blue/[0.05] dark:bg-brand-blue/10 border border-brand-blue/15 text-xs font-semibold text-text-gray">
                                <Clock className="w-4 h-4 text-brand-blue shrink-0" />
                                <span>
                                    {isEn
                                        ? 'Operating Hours: Mon – Fri, 09:00 – 17:00 WIB'
                                        : 'Jam Operasional: Senin – Jumat, 09.00 – 17.00 WIB'}
                                </span>
                            </div>
                        </div>

                        {/* Value Points */}
                        <div className="pt-4 border-t border-glass-border space-y-2.5">
                            {[
                                isEn ? 'Free initial consultation with zero commitment' : 'Konsultasi awal gratis tanpa komitmen',
                                isEn ? 'Fast response directly via CRM & WhatsApp' : 'Respon cepat langsung terhubung ke CRM & WhatsApp',
                                isEn ? 'Tailored scope & transparent cost estimation' : 'Estimasi kebutuhan dan biaya yang transparan',
                            ].map((point, idx) => (
                                <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-text-gray">
                                    <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0" />
                                    <span>{point}</span>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>

                    {/* Right Column: Contact Form (7 cols) */}
                    <ScrollReveal
                        animation="slide-left"
                        delay={140}
                        className="lg:col-span-7 bg-white dark:bg-glass-bg border border-glass-border p-7 md:p-10 rounded-3xl shadow-xl"
                    >
                        <ContactForm />
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
}
