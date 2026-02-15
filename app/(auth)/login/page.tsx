'use client'

import { createClient } from '@/utils/supabase/client'
import { useState } from 'react'
import { Bookmark, ShieldCheck } from 'lucide-react'

export default function LoginPage() {
    const [loading, setLoading] = useState(false)
    const supabase = createClient()

    const handleLogin = async () => {
        setLoading(true)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })
            if (error) throw error
        } catch (error) {
            console.error('Login error:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 overflow-hidden">
            {/* Animated Blurred Glow Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-float pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-400 rounded-full mix-blend-multiply filter blur-[120px] opacity-20 animate-float-delayed pointer-events-none" />
            <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-300 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse pointer-events-none" />

            <main className="relative z-10 w-full max-w-[460px] animate-fade-in">
                {/* Brand Presence - Consistent Premium Logo */}
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-blue-600 to-purple-600 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:shadow-xl">
                            <Bookmark className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Smart<span className="text-indigo-600">Mark</span>
                        </span>
                    </div>
                    <div className="mt-5 space-y-2">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium tracking-tight max-w-[320px] leading-relaxed">
                            Securely manage and sync your bookmarks across devices.
                        </p>
                    </div>
                </div>

                {/* Glassmorphism Login Card */}
                <div className="glass-card p-10 md:p-12 rounded-[2.5rem] relative overflow-hidden group transition-all duration-500 hover:shadow-[0_20px_50px_rgba(31,38,135,0.12)] hover:-translate-y-1">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />

                    <div className="relative z-10 space-y-8">
                        <div className="text-center space-y-2">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Welcome back</h2>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Continue with your secure workspace</p>
                        </div>

                        <div className="w-full h-px bg-slate-200/60 dark:bg-slate-800/60 shadow-inner" />

                        <button
                            onClick={handleLogin}
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-4 px-6 py-4 bg-slate-900 dark:bg-white hover:bg-black dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-2xl shadow-xl transition-all duration-300 active:scale-[0.97] group/btn overflow-hidden relative"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-slate-400 border-t-white dark:border-slate-300 dark:border-t-slate-900 rounded-full animate-spin" />
                            ) : (
                                <>
                                    <svg className="w-5 h-5 shrink-0 transition-transform group-hover/btn:scale-110" viewBox="0 0 24 24">
                                        <path
                                            fill="currentColor"
                                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                        />
                                        <path
                                            fill="currentColor"
                                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                        />
                                        <path
                                            fill="currentColor"
                                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                                        />
                                        <path
                                            fill="currentColor"
                                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z"
                                        />
                                    </svg>
                                    <span>Continue with Google</span>
                                </>
                            )}
                        </button>

                        <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            OAuth 2.0 Protected Service
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <footer className="mt-12 flex justify-center gap-8 text-[11px] font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest">
                    <a href="#" className="hover:text-indigo-500 dark:hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-indigo-500 dark:hover:text-white transition-colors">Terms of Use</a>
                    <a href="#" className="hover:text-indigo-500 dark:hover:text-white transition-colors">Support</a>
                </footer>
            </main>
        </div>
    )
}
