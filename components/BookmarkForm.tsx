'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Plus, Globe, Type, Sparkles } from 'lucide-react'
import { Bookmark as BookmarkType } from '@/types'

interface BookmarkFormProps {
    userId: string
    onAdded?: (bookmark: BookmarkType) => void
}

export default function BookmarkForm({ userId, onAdded }: BookmarkFormProps) {
    const [loading, setLoading] = useState(false)
    const [title, setTitle] = useState('')
    const [url, setUrl] = useState('')
    const [success, setSuccess] = useState(false)
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const cleanTitle = title.trim()
        let cleanUrl = url.trim()

        if (!cleanTitle || !cleanUrl) return

        setLoading(true)
        setSuccess(false)

        try {
            // 1. Ensure the URL has a protocol
            if (!cleanUrl.startsWith('http')) {
                cleanUrl = `https://${cleanUrl}`
            }

            // 2. Perform a fresh session check
            const { data: { session }, error: sessionError } = await supabase.auth.getSession()
            const activeUserId = session?.user?.id || userId

            if (!activeUserId) {
                throw new Error('No active session found. Please log out and sign back in.')
            }

            console.log('Attempting save...', { title: cleanTitle, url: cleanUrl, user_id: activeUserId })

            // 3. Perform the save
            const { data, error, status, statusText } = await supabase
                .from('bookmarks')
                .insert([{
                    title: cleanTitle,
                    url: cleanUrl,
                    user_id: activeUserId,
                }])
                .select()

            if (error) {
                console.error('Database Error:', { error, status, statusText })
                if (status === 401 || status === 403) {
                    throw new Error('Permission denied. Please run the provided SQL script to fix RLS and Publication settings.')
                }
                throw new Error(error.message)
            }

            console.log('Saved successfully:', data)

            // 4. Update UI
            if (data?.[0] && onAdded) {
                onAdded(data[0] as BookmarkType)
            }

            setSuccess(true)
            setTitle('')
            setUrl('')
            setTimeout(() => setSuccess(false), 3000)
        } catch (err: any) {
            console.error('System Failure:', err)
            alert(`Error: ${err.message || 'Unknown network error'}\n\nTip: Double check your Supabase API keys in .env.local and run the SQL script in your dashboard.`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center">
                        <Plus className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Quick Add Mark</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Save any link in seconds</p>
                    </div>
                </div>
                {success && (
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-black rounded-full uppercase tracking-widest border border-green-500/20 animate-fade-in">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Added successfully
                    </div>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="relative group/field">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within/field:text-indigo-600 transition-colors">
                            <Type className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            placeholder="Name your mark..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            className="block w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-medium focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all dark:text-white placeholder:text-slate-500"
                        />
                    </div>

                    <div className="relative group/field">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within/field:text-indigo-600 transition-colors">
                            <Globe className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            placeholder="https://example.com"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            required
                            className="block w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-medium focus:bg-white dark:focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all dark:text-white placeholder:text-slate-500"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    suppressHydrationWarning
                    className="w-full h-14 bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.99] transition-all flex items-center justify-center gap-3 group/btn cursor-pointer"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>
                            <Plus className="w-5 h-5 transition-transform group-hover/btn:rotate-90" />
                            <span>{loading ? 'Adding to Library...' : 'Save Bookmark Now'}</span>
                        </>
                    )}
                </button>
            </form>
        </div>
    )
}
