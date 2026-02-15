'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import MobileNav from '@/components/MobileNav'
import { User, Save, Shield, Calendar, Fingerprint, Sparkles, Bookmark } from 'lucide-react'

interface SettingsContentProps {
    user: any
}

export default function SettingsContent({ user }: SettingsContentProps) {
    const [fullName, setFullName] = useState(user.user_metadata?.full_name || '')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [mounted, setMounted] = useState(false)
    const supabase = createClient()

    useEffect(() => {
        setMounted(true)
    }, [])

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        try {
            const { error } = await supabase.auth.updateUser({
                data: { full_name: fullName }
            })

            if (error) throw error
            setMessage('Profile updated successfully!')
        } catch (error) {
            console.error('Error updating profile:', error)
            setMessage('Failed to update profile.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
            <Sidebar />

            <div className="flex-1 flex flex-col min-w-0">
                <Header
                    userName={fullName}
                    userEmail={user.email}
                />

                <main className="flex-1 px-6 md:px-12 py-10 overflow-y-auto">
                    <div className="max-w-4xl mx-auto space-y-12 animate-fade-in">
                        {/* Mobile Brand Presence - Only visible on small screens */}
                        <div className="md:hidden flex items-center justify-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105">
                                    <Bookmark className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                                    Smart<span className="text-indigo-600">Mark</span>
                                </span>
                            </div>
                        </div>

                        <header className="space-y-4 border-b border-slate-100 dark:border-slate-800 pb-10">
                            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-full uppercase tracking-wider w-fit">
                                <Sparkles className="w-3 h-3" />
                                Account Settings
                            </div>
                            <div className="space-y-1">
                                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                                    Privacy & Identity
                                </h1>
                                <p className="text-base text-slate-500 dark:text-slate-400 font-medium">
                                    Manage your profile and account preferences.
                                </p>
                            </div>
                        </header>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
                            {/* Profile Info - Main Card */}
                            <div className="lg:col-span-2 space-y-8">
                                <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm p-8 group">
                                    <form onSubmit={handleUpdateProfile} className="space-y-8">
                                        <div className="flex items-center gap-5">
                                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-blue-500/20 group-hover:scale-105 transition-transform duration-500">
                                                {fullName[0]?.toUpperCase() || user.email[0].toUpperCase()}
                                            </div>
                                            <div className="space-y-1">
                                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Workspace Identity</h2>
                                                <div className="flex items-center gap-2">
                                                    <span className="px-2 py-0.5 bg-green-500/10 text-green-600 text-[10px] font-black rounded-full uppercase tracking-tighter">Active Sync</span>
                                                    <span className="px-2 py-0.5 bg-indigo-500/10 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-tighter">Pro User</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">
                                                    Your Display Name
                                                </label>
                                                <input
                                                    type="text"
                                                    value={fullName}
                                                    onChange={(e) => setFullName(e.target.value)}
                                                    placeholder="Enter your name"
                                                    className="block w-full px-5 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all dark:text-white outline-none"
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">
                                                    Email Address
                                                </label>
                                                <div className="relative group/field">
                                                    <input
                                                        type="email"
                                                        value={user.email}
                                                        disabled
                                                        className="block w-full px-5 py-4 bg-slate-100 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm text-slate-500 font-bold cursor-not-allowed italic"
                                                    />
                                                    <Shield className="absolute right-5 top-4 w-5 h-5 text-slate-300" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-4 flex items-center justify-between">
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 hover:scale-[1.02] hover:shadow-blue-500/30 active:scale-[0.98] transition-all disabled:opacity-50"
                                            >
                                                <Save className="w-5 h-5" />
                                                {loading ? 'Updating Workspace...' : 'Save Profile Changes'}
                                            </button>

                                            {message && (
                                                <p className={`text-sm font-bold animate-fade-in ${message.includes('success') ? 'text-green-600' : 'text-red-500'}`}>
                                                    {message}
                                                </p>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </div>

                            {/* Info Column */}
                            <div className="space-y-6">
                                <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-500/20 group">
                                    <Sparkles className="w-10 h-10 mb-6 animate-pulse" />
                                    <h3 className="text-xl font-black tracking-tight mb-2">SmartMark Pro</h3>
                                    <p className="text-indigo-100 text-sm font-semibold leading-relaxed mb-6">
                                        You&apos;re currently using the Pro version with unlimited bookmarks and real-time cloud sync enabled.
                                    </p>
                                    <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                                        <div className="w-[85%] h-full bg-white rounded-full"></div>
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest mt-3 opacity-80">85% Security Score</p>
                                </div>

                                <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm p-6 space-y-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl">
                                            <Fingerprint className="w-5 h-5 text-slate-400" />
                                        </div>
                                        <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Metadata</h4>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold text-slate-400">Created</span>
                                            <span className="text-xs font-black text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                                                <Calendar className="w-3 h-3" />
                                                {mounted ? new Date(user.created_at).toLocaleDateString() : 'Loading...'}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs font-bold text-slate-400">Account ID</span>
                                            <span className="text-[10px] font-mono font-bold text-slate-400 break-all">{mounted ? user.id : '...'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <MobileNav />
        </div>
    )
}
