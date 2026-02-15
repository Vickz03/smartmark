'use client'

import { useEffect, useState, useCallback, useMemo } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Bookmark as BookmarkType } from '@/types'
import { Trash2, Hash, Clock, ArrowUpRight, Globe } from 'lucide-react'

interface BookmarkListProps {
    bookmarks: BookmarkType[]
    setBookmarks: (fn: (prev: BookmarkType[]) => BookmarkType[]) => void
    userId: string
    searchQuery?: string
}

export default function BookmarkList({ bookmarks, setBookmarks, userId, searchQuery = '' }: BookmarkListProps) {
    const [loadingIds, setLoadingIds] = useState<Set<string>>(new Set())
    const [mounted, setMounted] = useState(false)
    const supabase = createClient()

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!userId) return

        const channel = supabase
            .channel(`bookmarks-user-${userId}`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                },
                (payload) => {
                    console.log('Realtime Change Received:', payload)
                    if (payload.eventType === 'INSERT') {
                        setBookmarks((prev) => {
                            const exists = prev.some((b) => b.id === payload.new.id)
                            if (exists) return prev
                            return [payload.new as BookmarkType, ...prev]
                        })
                    } else if (payload.eventType === 'DELETE') {
                        setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
                    } else if (payload.eventType === 'UPDATE') {
                        setBookmarks((prev) =>
                            prev.map((b) => (b.id === payload.new.id ? (payload.new as BookmarkType) : b))
                        )
                    }
                }
            )
            .subscribe((status, err) => {
                console.log(`Realtime Status (${userId}):`, status)
                if (err) console.error('Realtime Subscription Error:', err)

                if (status === 'TIMED_OUT') {
                    console.warn('Realtime timed out. This usually means the table is not in a Publication or RLS is blocking the connection.')
                }
            })

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, userId, setBookmarks])

    const filteredBookmarks = useMemo(() => {
        if (!searchQuery) return bookmarks
        const lowQuery = searchQuery.toLowerCase()
        return bookmarks.filter(
            (b) =>
                b.title.toLowerCase().includes(lowQuery) ||
                b.url.toLowerCase().includes(lowQuery)
        )
    }, [bookmarks, searchQuery])

    const handleDelete = useCallback(async (id: string) => {
        if (!confirm('Are you sure you want to remove this mark?')) return

        setLoadingIds((prev) => new Set(prev).add(id))
        try {
            const { error } = await supabase.from('bookmarks').delete().eq('id', id)
            if (error) throw error
        } catch (error) {
            console.error('Error deleting bookmark:', error)
        } finally {
            setLoadingIds((prev) => {
                const next = new Set(prev)
                next.delete(id)
                return next
            })
        }
    }, [supabase])

    const getHostname = (url: string) => {
        try {
            return new URL(url.startsWith('http') ? url : `https://${url}`).hostname
        } catch {
            return 'website'
        }
    }

    if (!mounted) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="h-44 bg-white dark:bg-slate-900 rounded-[2rem] animate-pulse border border-slate-100 dark:border-slate-800" />
                ))}
            </div>
        )
    }

    if (filteredBookmarks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] bg-white/50 dark:bg-slate-950/50">
                <Hash className="w-12 h-12 text-slate-200 dark:text-slate-800 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Library is Empty
                </h3>
                <p className="text-sm text-slate-500 mt-2 font-medium">
                    {searchQuery ? `No results found for "${searchQuery}"` : 'Your library is ready. Start adding marks above.'}
                </p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBookmarks.map((bookmark) => (
                <div
                    key={bookmark.id}
                    className="group relative flex flex-col justify-between bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 group transform-gpu"
                >
                    <div className="space-y-4">
                        <div className="flex items-start justify-between">
                            <div className="w-12 h-12 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-100 dark:border-slate-800 shadow-inner group-hover:scale-110 transition-transform duration-500">
                                <img
                                    src={`https://www.google.com/s2/favicons?domain=${getHostname(bookmark.url)}&sz=64`}
                                    alt=""
                                    className="w-6 h-6 object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://www.google.com/s2/favicons?domain=example.com&sz=64'
                                    }}
                                />
                            </div>

                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                                <a
                                    href={bookmark.url.startsWith('http') ? bookmark.url : `https://${bookmark.url}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-all"
                                    title="Visit Website"
                                >
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                                <button
                                    onClick={() => handleDelete(bookmark.id)}
                                    disabled={loadingIds.has(bookmark.id)}
                                    className="p-2.5 text-slate-400 hover:text-red-500 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 transition-all"
                                    title="Remove Bookmark"
                                >
                                    {loadingIds.has(bookmark.id) ? (
                                        <div className="w-4 h-4 border-2 border-slate-200 border-t-red-600 rounded-full animate-spin" />
                                    ) : (
                                        <Trash2 className="w-4 h-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-1.5 pt-2">
                            <div className="flex items-center gap-2">
                                <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-1 tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                    {bookmark.title}
                                </h3>
                                <span className="hidden group-hover:block px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-[9px] font-black text-slate-500 rounded-md uppercase tracking-tighter">
                                    Mark
                                </span>
                            </div>
                            <p className="text-[12px] text-slate-500 truncate font-semibold flex items-center gap-1.5">
                                <Globe className="w-3 h-3 text-slate-300 group-hover:text-blue-400 transition-colors" />
                                {bookmark.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-900 flex items-center justify-between text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5" />
                            <span>
                                {new Date(bookmark.created_at).toLocaleDateString(undefined, {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </span>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter transition-all group-hover:bg-blue-600 group-hover:text-white">
                            Verified Mark
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
