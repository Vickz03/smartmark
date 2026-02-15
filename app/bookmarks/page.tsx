export const dynamic = 'force-dynamic'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import DashboardContent from '@/components/DashboardContent'
import { Bookmark } from '@/types'

export default async function BookmarksPage() {
    const supabase = createClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) {
        redirect('/login')
    }

    const { data: bookmarks, error: bookmarksError } = await supabase
        .from('bookmarks')
        .select('*')
        .order('created_at', { ascending: false })

    if (bookmarksError) {
        throw new Error('Failed to fetch bookmarks')
    }

    return (
        <DashboardContent
            initialBookmarks={(bookmarks as Bookmark[]) || []}
            userId={user.id}
            userEmail={user.email}
            userName={user.user_metadata?.full_name}
            title="All Bookmarks"
            showQuickAdd={false}
        />
    )
}
