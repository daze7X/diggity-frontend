'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { KeyRound, Mail, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import AuthShell from '../../components/auth/AuthShell';

export default function LoginPage() {
    return (
        <React.Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-brand-bg">
                    <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
                </div>
            }
        >
            <LoginForm />
        </React.Suspense>
    );
}

function LoginForm() {
    const { user, login, loading } = useAuth();
    const { language: locale } = useLanguage();
    const isEn = locale === 'en';
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            await login(email, password);
            router.push(redirectUrl);
        } catch (err: any) {
            console.error('Login error:', err);
            setStatus('error');
            setErrorMessage(
                err.message ||
                    (isEn
                        ? 'Failed to sign in. Please check your email and password.'
                        : 'Gagal masuk. Periksa kembali email dan kata sandi Anda.')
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
            mode="login"
            locale={locale}
            title={isEn ? 'Welcome back' : 'Masuk ke Akun Anda'}
            subtitle={
                isEn
                    ? 'Enter your credentials to access your Diggity dashboard.'
                    : 'Masukkan email dan kata sandi untuk mengakses dashboard Diggity Anda.'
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

            <form className="space-y-5 text-left" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                    <label htmlFor="login-email" className="text-xs font-bold text-text-main block">
                        {isEn ? 'Email Address' : 'Alamat Email'}
                    </label>
                    <div className="relative">
                        <Mail className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            id="login-email"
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

                <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                        <label htmlFor="login-password" className="text-xs font-bold text-text-main">
                            {isEn ? 'Password' : 'Kata Sandi'}
                        </label>
                        <Link
                            href="/contact?service=Bantuan%20Reset%20Password"
                            className="text-xs font-semibold text-brand-blue hover:underline"
                        >
                            {isEn ? 'Need help signing in?' : 'Lupa kata sandi?'}
                        </Link>
                    </div>
                    <div className="relative">
                        <KeyRound className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            id="login-password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="block w-full pl-11 pr-11 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                            placeholder={isEn ? 'Enter your password' : 'Masukkan kata sandi'}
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

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-brand-blue hover:bg-brand-blue-dark text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-brand-blue/15 cursor-pointer"
                    >
                        {status === 'loading' ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{isEn ? 'Signing in...' : 'Sedang masuk...'}</span>
                            </>
                        ) : (
                            <span>{isEn ? 'Sign In' : 'Masuk'}</span>
                        )}
                    </button>
                </div>
            </form>

            <div className="mt-7 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-text-gray">
                {isEn ? "Don't have an account yet? " : 'Belum punya akun? '}
                <Link href={`/register${redirectQuery}`} className="font-bold text-brand-blue hover:underline">
                    {isEn ? 'Create an account' : 'Daftar sekarang'}
                </Link>
            </div>
        </AuthShell>
    );
}
