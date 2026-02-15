'use client'

import { useEffect, useState } from 'react'
import { Search, Bell, Bookmark, ChevronDown } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

interface HeaderProps {
    userName?: string
    userEmail?: string
    searchQuery?: string
    setSearchQuery?: (query: string) => void
}

export default function Header({ userName, userEmail, searchQuery, setSearchQuery }: HeaderProps) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const displayName = userName || userEmail?.split('@')[0] || 'User'

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between h-20 px-6 md:px-10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-all duration-300">
            {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
                {setSearchQuery && (
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-600 transition-colors">
                            <Search className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search your marks..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="block w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm focus:bg-white dark:focus:bg-slate-950 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 outline-none transition-all placeholder:text-slate-500 dark:text-white"
                        />
                    </div>
                )}
            </div>

            {/* Actions Section */}
            <div className="flex items-center gap-4 ml-6">
                <div className="flex items-center gap-2 pr-6 border-r border-slate-100 dark:border-slate-800">
                    <ThemeToggle />
                    <button className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all relative group">
                        <Bell className="w-5 h-5 group-hover:shake" />
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-600 rounded-full border-2 border-white dark:border-slate-950" />
                    </button>
                </div>

                {/* Branded Profile Section */}
                <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-blue-600 to-purple-600 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl">
                        <Bookmark className="w-5 h-5 text-white" />
                    </div>

                    <div className="hidden sm:flex flex-col leading-tight">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                            {mounted ? displayName : 'Loading...'}
                        </span>
                        <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                            PRO PLAN
                        </span>
                    </div>
                </div>
            </div>
        </header>
    )
}
