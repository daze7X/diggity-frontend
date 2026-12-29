'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { User, Mail, KeyRound, Loader2, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import AuthShell from '../../components/auth/AuthShell';

export default function RegisterPage() {
    return (
        <React.Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-brand-bg">
                    <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
                </div>
            }
        >
            <RegisterForm />
        </React.Suspense>
    );
}

function RegisterForm() {
    const { user, register, loading } = useAuth();
    const { language: locale } = useLanguage();
    const isEn = locale === 'en';
    const router = useRouter();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const searchParams = useSearchParams();
    const redirectUrl = searchParams.get('redirect') || '/dashboard';
    const redirectQuery = redirectUrl !== '/dashboard' ? `?redirect=${encodeURIComponent(redirectUrl)}` : '';

    useEffect(() => {
        if (!loading && user) {
            router.push(redirectUrl);
        }
    }, [user, loading, router, redirectUrl]);

    const passwordsTyped = password.length > 0 && passwordConfirmation.length > 0;
    const passwordsMatch = password === passwordConfirmation;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        if (password.length < 8) {
            setStatus('error');
            setErrorMessage(
                isEn ? 'Password must be at least 8 characters.' : 'Kata sandi minimal 8 karakter.'
            );
            return;
        }

        if (password !== passwordConfirmation) {
            setStatus('error');
            setErrorMessage(
                isEn ? 'Password confirmation does not match.' : 'Konfirmasi kata sandi tidak cocok.'
            );
            return;
        }

        try {
            await register(name, email, password, passwordConfirmation);
            setStatus('success');
            router.push(redirectUrl);
        } catch (err: any) {
            console.error('Registration error:', err);
            setStatus('error');
            setErrorMessage(
                err.message ||
                    (isEn
                        ? 'Failed to create account. Please try again.'
                        : 'Gagal membuat akun. Silakan coba kembali.')
            );
        }
    };

    if (loading || user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-brand-bg">
                <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
            </div>
        );
    }

    return (
        <AuthShell
            mode="register"
            locale={locale}
            title={isEn ? 'Create your account' : 'Buat Akun Baru'}
            subtitle={
                isEn
                    ? 'Fill in your details below to start using the Diggity portal.'
                    : 'Lengkapi data diri di bawah ini untuk mulai menggunakan portal Diggity.'
            }
            redirectQuery={redirectQuery}
        >
            {status === 'error' && (
                <div
                    role="alert"
                    className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs sm:text-sm font-semibold flex items-start gap-2.5 text-left"
                >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                </div>
            )}

            <form className="space-y-4 text-left" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label htmlFor="register-name" className="text-xs font-bold text-text-main block">
                            {isEn ? 'Full Name' : 'Nama Lengkap'}
                        </label>
                        <div className="relative">
                            <User className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                id="register-name"
                                type="text"
                                autoComplete="name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="block w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                                placeholder={isEn ? 'Your full name' : 'Nama lengkap Anda'}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="register-email" className="text-xs font-bold text-text-main block">
                            {isEn ? 'Email Address' : 'Alamat Email'}
                        </label>
                        <div className="relative">
                            <Mail className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                                id="register-email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="block w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                                placeholder="email@domain.com"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="register-password" className="text-xs font-bold text-text-main block">
                        {isEn ? 'Password' : 'Kata Sandi'}
                    </label>
                    <div className="relative">
                        <KeyRound className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            id="register-password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            required
                            minLength={8}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="block w-full pl-11 pr-11 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                            placeholder={isEn ? 'Minimum 8 characters' : 'Minimal 8 karakter'}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                                showPassword
                                    ? isEn
                                        ? 'Hide password'
                                        : 'Sembunyikan kata sandi'
                                    : isEn
                                      ? 'Show password'
                                      : 'Lihat kata sandi'
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-text-main hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="register-confirm-password" className="text-xs font-bold text-text-main block">
                        {isEn ? 'Confirm Password' : 'Konfirmasi Kata Sandi'}
                    </label>
                    <div className="relative">
                        <KeyRound className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            id="register-confirm-password"
                            type={showConfirmPassword ? 'text' : 'password'}
                            autoComplete="new-password"
                            required
                            minLength={8}
                            value={passwordConfirmation}
                            onChange={(e) => setPasswordConfirmation(e.target.value)}
                            className={`block w-full pl-11 pr-11 py-3 bg-slate-50 dark:bg-slate-950 border rounded-xl text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                                passwordsTyped && !passwordsMatch
                                    ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500'
                                    : passwordsTyped && passwordsMatch
                                      ? 'border-emerald-500/60 focus:ring-emerald-500/20 focus:border-emerald-500'
                                      : 'border-slate-200 dark:border-slate-800 focus:ring-brand-blue/30 focus:border-brand-blue'
                            }`}
                            placeholder={isEn ? 'Repeat your password' : 'Ulangi kata sandi Anda'}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            aria-label={
                                showConfirmPassword
                                    ? isEn
                                        ? 'Hide confirmation password'
                                        : 'Sembunyikan konfirmasi kata sandi'
                                    : isEn
                                      ? 'Show confirmation password'
                                      : 'Lihat konfirmasi kata sandi'
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-text-main hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                    {passwordsTyped && (
                        <div
                            className={`flex items-center gap-1.5 text-xs font-semibold pt-0.5 ${
                                passwordsMatch ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                            }`}
                        >
                            {passwordsMatch ? (
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span>
                                {passwordsMatch
                                    ? isEn
                                        ? 'Passwords match'
                                        : 'Kata sandi cocok'
                                    : isEn
                                      ? 'Passwords do not match'
                                      : 'Kata sandi belum cocok'}
                            </span>
                        </div>
                    )}
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-brand-blue hover:bg-brand-blue-dark text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-brand-blue/15 cursor-pointer"
                    >
                        {status === 'loading' ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{isEn ? 'Creating account...' : 'Membuat akun...'}</span>
                            </>
                        ) : (
                            <span>{isEn ? 'Create Account' : 'Daftar Sekarang'}</span>
                        )}
                    </button>
                </div>
            </form>

            <div className="mt-7 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-text-gray">
                {isEn ? 'Already have an account? ' : 'Sudah punya akun? '}
                <Link href={`/login${redirectQuery}`} className="font-bold text-brand-blue hover:underline">
                    {isEn ? 'Sign in' : 'Masuk di sini'}
                </Link>
            </div>
        </AuthShell>
    );
}
