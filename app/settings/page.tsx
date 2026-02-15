import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import SettingsContent from '@/components/SettingsContent'

export default async function SettingsPage() {
    const supabase = createClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError || !user) {
        redirect('/login')
    }

    return <SettingsContent user={user} />
}
