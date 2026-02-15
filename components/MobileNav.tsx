'use client'

import Link from 'next/link'
import { LayoutDashboard, Bookmark as BookmarkIcon, Settings, User } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function MobileNav() {
    const pathname = usePathname()

    const links = [
        { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
        { href: '/bookmarks', label: 'Saved', icon: BookmarkIcon },
        { href: '/settings', label: 'Settings', icon: Settings },
    ]

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 px-8 py-4 flex items-center justify-between shadow-[0_-5px_30px_rgba(0,0,0,0.08)]">
            {links.map((link) => {
                const Icon = link.icon
                const isActive = pathname === link.href
                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${isActive ? 'text-indigo-600 dark:text-indigo-400 scale-110' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                            }`}
                    >
                        <div className={`p-1 rounded-lg ${isActive ? 'bg-indigo-50 dark:bg-indigo-500/10' : ''}`}>
                            <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[9px] font-black uppercase tracking-[0.15em]">{link.label}</span>
                    </Link>
                )
            })}
        </nav>
    )
}
