export interface Bookmark {
    id: string
    user_id: string
    title: string
    url: string
    created_at: string
}

export type NewBookmark = Omit<Bookmark, 'id' | 'created_at'>
