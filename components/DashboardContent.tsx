'use client'

import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import BookmarkForm from '@/components/BookmarkForm'
import BookmarkList from '@/components/BookmarkList'
import MobileNav from '@/components/MobileNav'
import { Bookmark as BookmarkType } from '@/types'
import { BarChart3, Zap, Sparkles, Bookmark as BookmarkIcon } from 'lucide-react'

interface DashboardContentProps {
    initialBookmarks: BookmarkType[]
    userId: string
    userEmail?: string
    userName?: string
    title?: string
    showQuickAdd?: boolean
}

export default function DashboardContent({
    initialBookmarks = [],
    userId,
    userEmail,
    userName,
    title,
    showQuickAdd = true
}: DashboardContentProps) {
    const [bookmarks, setBookmarks] = useState<BookmarkType[]>(initialBookmarks)
    const [searchQuery, setSearchQuery] = useState('')
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const handleBookmarkAdded = (newBookmark: BookmarkType) => {
        setBookmarks((prev) => [newBookmark, ...prev])
    }

    const nameToDisplay = userName || userEmail?.split('@')[0] || 'User'
    const pageTitle = title || `Hey, ${nameToDisplay} 👋`

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
            <Sidebar />

            <div className="flex-1 flex flex-col min-w-0">
                <Header
                    userName={nameToDisplay}
                    userEmail={userEmail}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />

                <main className="flex-1 px-6 md:px-12 py-10 overflow-y-auto">
                    <div className="max-w-7xl mx-auto space-y-12 animate-fade-in">
                        {/* Mobile Brand Presence - Only visible on small screens */}
                        <div className="md:hidden flex items-center justify-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-blue-600 to-purple-600 flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                                    <BookmarkIcon className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                                    Smart<span className="text-indigo-600">Mark</span>
                                </span>
                            </div>
                        </div>

                        {/* Header Section - Refined with Premium Hierarchy */}
                        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 py-4 border-b border-slate-100 dark:border-slate-800 pb-10">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-full uppercase tracking-wider w-fit">
                                    <Sparkles className="w-3 h-3" />
                                    Personal Workspace
                                </div>
                                <div className="space-y-2">
                                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                                        {pageTitle}
                                    </h1>
                                    <p className="text-base text-slate-500 dark:text-slate-400 font-medium">
                                        Let&apos;s organize your digital library today.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                <div className="bg-white dark:bg-slate-900 px-6 py-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-5 group hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-default min-w-[200px]">
                                    <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                                        <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-black text-slate-900 dark:text-white leading-none tracking-tighter">{bookmarks.length}</p>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1.5">Total Marks</p>
                                    </div>
                                </div>
                            </div>
                        </header>

                        {/* Quick Add Section */}
                        {showQuickAdd && (
                            <section className="relative group pt-4">
                                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-[2.2rem] blur opacity-5 group-hover:opacity-10 transition duration-1000 group-hover:duration-200 pointer-events-none"></div>
                                <BookmarkForm userId={userId} onAdded={handleBookmarkAdded} />
                            </section>
                        )}

                        {/* Library Section */}
                        <section className="pb-24 pt-4">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                                        <BookmarkIcon className="w-4 h-4 text-white" />
                                    </div>
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight uppercase">
                                        {searchQuery ? 'Search Results' : 'Your Library'}
                                    </h2>
                                </div>

                                <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-black rounded-full uppercase tracking-widest border border-green-500/20">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    Live Sync Active
                                </div>
                            </div>

                            <BookmarkList
                                bookmarks={bookmarks}
                                setBookmarks={setBookmarks}
                                userId={userId}
                                searchQuery={searchQuery}
                            />
                        </section>
                    </div>
                </main>
            </div>
            <MobileNav />
        </div>
    )
}
