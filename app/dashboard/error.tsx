'use client'

import { useEffect } from 'react'
import { AlertCircle, RefreshCcw, Home } from 'lucide-react'
import Link from 'next/link'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Dashboard Error:', error)
    }, [error])

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6 text-red-600">
                <AlertCircle className="w-8 h-8" />
            </div>

            <h2 className="text-2xl font-bold text-neutral-900 mb-2">
                Something went wrong
            </h2>
            <p className="text-neutral-500 max-w-sm mb-8">
                We encountered an error while loading your bookmarks. This might be a temporary connection issue.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                    onClick={() => reset()}
                    className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-md active:scale-95"
                >
                    <RefreshCcw className="w-4 h-4" />
                    Try Again
                </button>

                <Link
                    href="/"
                    className="flex items-center gap-2 px-6 py-2.5 bg-white text-neutral-700 border border-neutral-200 font-semibold rounded-xl hover:bg-neutral-50 transition-all active:scale-95"
                >
                    <Home className="w-4 h-4" />
                    Go Home
                </Link>
            </div>

            {process.env.NODE_ENV === 'development' && (
                <div className="mt-12 p-4 bg-neutral-100 rounded-lg text-left max-w-2xl w-full">
                    <p className="text-xs font-mono text-neutral-500 break-all">
                        {error.message}
                    </p>
                </div>
            )}
        </div>
    )
}
