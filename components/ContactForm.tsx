'use client';

import { useLanguage } from '../context/LanguageContext';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { api } from '../lib/api';
import { executeRecaptcha } from '../lib/recaptcha';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

function ContactFormContent() {
    const { language, t } = useLanguage();
    const isEn = language === 'en';
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: isEn ? 'General Consultation' : 'Konsultasi Umum',
        message: '',
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');

    const searchParams = useSearchParams();
    const packageParam = searchParams.get('package');
    const bundleParam = searchParams.get('bundle');
    const serviceParam = searchParams.get('service');

    useEffect(() => {
        if (serviceParam) {
            setFormData(prev => ({
                ...prev,
                service: serviceParam,
                message: prev.message || (isEn
                    ? `Hello Diggity, I would like to consult regarding "${serviceParam}". Please contact me.`
                    : `Halo Diggity, saya ingin berkonsultasi mengenai layanan "${serviceParam}". Mohon hubungi saya.`)
            }));
        } else if (bundleParam) {
            const bundleTitle = bundleParam.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
            setFormData(prev => ({
                ...prev,
                service: isEn ? 'Bundle Inquiry' : 'Pertanyaan Bundle',
                message: isEn ? `Hello Diggity, I am interested in "${bundleTitle}". Please contact me.` : `Halo Diggity, saya tertarik mengenai "${bundleTitle}". Mohon hubungi saya.`
            }));
        } else if (packageParam) {
            let prefilledMessage = '';

            if (packageParam === 'starter-pack') {
                prefilledMessage = isEn ? 'Hello Diggity, I am interested in consulting about the "Starter Pack" package. Please contact me.' : 'Halo Diggity, saya tertarik untuk berkonsultasi mengenai pemesanan paket "Starter Pack" (1 Landing Page). Mohon hubungi saya.';
            } else if (packageParam === 'business-pro') {
                prefilledMessage = isEn ? 'Hello Diggity, I am interested in consulting about the "Business Pro" package. Please contact me.' : 'Halo Diggity, saya tertarik untuk berkonsultasi mengenai pemesanan paket "Business Pro" (Hingga 5 Halaman + CMS). Mohon hubungi saya.';
            } else if (packageParam === 'enterprise-custom') {
                prefilledMessage = isEn ? 'Hello Diggity, I am interested in consulting about the "Enterprise Custom" package. Please contact me.' : 'Halo Diggity, saya tertarik untuk berkonsultasi mengenai pemesanan paket "Enterprise Custom" (Aplikasi Web/ERP/Mobile Kustom). Mohon hubungi saya.';
            }

            setFormData((prev) => ({
                ...prev,
                service: isEn ? 'Package Inquiry' : 'Pertanyaan Paket',
                message: prefilledMessage,
            }));
        }
    }, [packageParam, bundleParam, serviceParam, isEn]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        try {
            const recaptchaToken = await executeRecaptcha('contact');
            await api.submitLead({
                ...formData,
                company: formData.company.trim() || (isEn ? 'Individual' : 'Perorangan'),
                recaptcha_token: recaptchaToken
            });
            setStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                company: '',
                service: isEn ? 'Technology/Marketing Services' : 'Layanan Teknologi/Marketing',
                message: '',
            });
            setMessage(isEn ? 'Your message has been sent successfully! Our team will contact you shortly.' : 'Pesan Anda berhasil terkirim! Tim kami akan segera menghubungi Anda.');
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message || (isEn ? 'Failed to send message. Please try again.' : 'Gagal mengirim pesan. Silakan coba kembali.'));
        }
    };

    return (
        <div className="relative overflow-hidden rounded-2xl bg-glass-bg border border-glass-border p-8 md:p-10 shadow-[0_20px_50px_-12px_rgba(10,25,47,0.08)] dark:shadow-[0_12px_40px_0_rgba(0,0,0,0.6)]" style={{ boxShadow: 'var(--card-inset), var(--card-shadow)' }}>
            <div className="grain-noise pointer-events-none" />
            <div className="topographic-bg pointer-events-none" />
            
            <div className="relative z-20 space-y-6 text-left">
                <h3 className="text-2xl font-bold text-text-main">{isEn ? 'Consultation' : 'Konsultasi'}</h3>
                
                {status === 'success' ? (
                    <div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
                        <div className="w-16 h-16 rounded-full bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center text-brand-blue">
                            <CheckCircle2 className="w-10 h-10" />
                        </div>
                        <h4 className="text-lg font-semibold text-text-main">{isEn ? 'Thank You!' : 'Terima Kasih!'}</h4>
                        <p className="text-sm text-text-gray max-w-sm">{message}</p>
                        <button
                            onClick={() => setStatus('idle')}
                            className="mt-4 px-6 py-2.5 text-sm font-semibold text-white bg-brand-blue hover:bg-brand-blue-dark rounded-lg transition-colors cursor-pointer"
                        >
                            {isEn ? 'Send Another Message' : 'Kirim Pesan Lain'}
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Name */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-text-gray">
                                    {isEn ? 'Full Name' : 'Nama Lengkap'} <span className="text-brand-blue">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder={isEn ? 'Enter your full name' : 'Masukkan nama Anda'}
                                    className="w-full px-4 py-2.5 bg-neutral-950/5 dark:bg-neutral-950/20 border border-glass-border rounded-lg focus:border-brand-blue focus:outline-none text-sm text-text-main placeholder-text-muted"
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-text-gray">
                                    {isEn ? 'Email Address' : 'Email (Aktif)'} <span className="text-brand-blue">*</span>
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder={isEn ? "name@example.com" : "nama@gmail.com"}
                                    className="w-full px-4 py-2.5 bg-neutral-950/5 dark:bg-neutral-950/20 border border-glass-border rounded-lg focus:border-brand-blue focus:outline-none text-sm text-text-main placeholder-text-muted"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Phone */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-text-gray">
                                    {isEn ? 'WhatsApp Number' : 'No. WhatsApp'} <span className="text-brand-blue">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder={isEn ? 'e.g. +628123456789' : 'Contoh: 08123456789'}
                                    className="w-full px-4 py-2.5 bg-neutral-950/5 dark:bg-neutral-950/20 border border-glass-border rounded-lg focus:border-brand-blue focus:outline-none text-sm text-text-main placeholder-text-muted"
                                />
                            </div>

                            {/* Company / Brand (Optional) */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold uppercase tracking-wider text-text-gray">
                                    {isEn ? 'Brand / Business / Company' : 'Nama Brand / Bisnis'}{' '}
                                    <span className="text-text-muted font-medium normal-case">
                                        ({isEn ? 'Optional' : 'Opsional'})
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    placeholder={isEn ? 'Brand / company, or leave blank if personal' : 'Nama brand/PT, atau kosongkan jika perorangan'}
                                    className="w-full px-4 py-2.5 bg-neutral-950/5 dark:bg-neutral-950/20 border border-glass-border rounded-lg focus:border-brand-blue focus:outline-none text-sm text-text-main placeholder-text-muted"
                                />
                            </div>
                        </div>


                        {/* Message */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase tracking-wider text-text-gray">
                                {isEn ? 'Project Details' : 'Detail Kebutuhan Proyek'} <span className="text-brand-blue">*</span>
                            </label>
                            <textarea
                                required
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder={isEn ? 'Describe your project or consultation needs...' : 'Tuliskan spesifikasi kebutuhan sistem Anda...'}
                                className="w-full px-4 py-2.5 bg-neutral-950/5 dark:bg-neutral-950/20 border border-glass-border rounded-lg focus:border-brand-blue focus:outline-none text-sm text-text-main placeholder-text-muted"
                            ></textarea>
                        </div>

                        {status === 'error' && (
                            <div className="flex items-center space-x-2 text-rose-500 text-sm">
                                <AlertCircle className="w-4 h-4" />
                                <span>{message}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="flex items-center justify-center w-full px-6 py-3.5 text-base font-bold text-white bg-brand-blue hover:bg-brand-blue-dark rounded-xl transition-all cursor-pointer disabled:bg-brand-blue/30 disabled:text-text-muted group shadow-md shadow-brand-blue/15"
                        >
                            {status === 'loading' ? (
                                isEn ? 'Sending...' : 'Mengirim...'
                            ) : (
                                <>
                                    {isEn ? 'Submit Inquiry' : 'Kirim Pengajuan (Masuk CRM & WA)'}
                                    <Send className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default function ContactForm() {
    return (
        <Suspense fallback={<div className="text-text-muted text-sm text-center py-10">Memuat formulir...</div>}>
            <ContactFormContent />
        </Suspense>
    );
}

