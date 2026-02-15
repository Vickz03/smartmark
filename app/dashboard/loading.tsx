export default function Loading() {
    return (
        <div className="flex min-h-screen bg-white dark:bg-neutral-950">
            {/* Sidebar Skeleton */}
            <div className="hidden md:block w-64 border-r border-neutral-100 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/50 p-6 space-y-8">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
                    <div className="w-24 h-5 bg-neutral-200 dark:bg-neutral-800 rounded-lg" />
                </div>
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="w-full h-10 bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
                    ))}
                </div>
            </div>

            <div className="flex-1">
                {/* Header Skeleton */}
                <div className="h-16 border-b border-neutral-100 dark:border-neutral-900 px-8 flex items-center justify-between">
                    <div className="w-64 h-8 bg-neutral-100 dark:bg-neutral-900 rounded-xl" />
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-neutral-100 dark:bg-neutral-900 rounded-full" />
                        <div className="w-8 h-8 bg-neutral-100 dark:bg-neutral-900 rounded-full" />
                    </div>
                </div>

                {/* Main Content Skeleton */}
                <div className="p-8 max-w-5xl mx-auto space-y-10">
                    <div className="space-y-3">
                        <div className="w-48 h-8 bg-neutral-100 dark:bg-neutral-900 rounded-xl animate-pulse" />
                        <div className="w-32 h-4 bg-neutral-100 dark:bg-neutral-900 rounded-lg animate-pulse" />
                    </div>

                    <div className="h-48 bg-neutral-50 dark:bg-neutral-900/50 rounded-3xl animate-pulse border border-neutral-100 dark:border-neutral-800" />

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-44 bg-neutral-50 dark:bg-neutral-900/50 rounded-3xl animate-pulse border border-neutral-100 dark:border-neutral-800" />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
