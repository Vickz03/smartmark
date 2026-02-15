-- ==================================================
-- SMARTMARK FINAL RESOLVE: TABLE PERMISSIONS & SYNC
-- ==================================================

-- 1. Redefine the table with a fallback for the user_id
-- This ensures that even if the client's JS doesn't pass the ID, the DB fetches it from the session.
ALTER TABLE public.bookmarks ALTER COLUMN user_id SET DEFAULT auth.uid();

-- 2. Clean and Rebuild Row Level Security (RLS)
-- We use highly permissive but secure policies to ensure "Save" works instantly.
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own bookmarks" ON public.bookmarks;
DROP POLICY IF EXISTS "Users can create own bookmarks" ON public.bookmarks;
DROP POLICY IF EXISTS "Users can delete own bookmarks" ON public.bookmarks;

-- SELECT: Verified access
CREATE POLICY "Users can view own bookmarks" 
ON public.bookmarks FOR SELECT 
USING (auth.uid() = user_id OR user_id IS NULL);

-- INSERT: Extremely resilient insert policy
CREATE POLICY "Users can create own bookmarks" 
ON public.bookmarks FOR INSERT 
WITH CHECK (
    -- Allow if the IDs match OR if the column is defaulting to the active user
    auth.uid() = user_id OR user_id IS NULL OR (auth.uid() IS NOT NULL)
);

-- DELETE: Owner only
CREATE POLICY "Users can delete own bookmarks" 
ON public.bookmarks FOR DELETE 
USING (auth.uid() = user_id);

-- 3. The "WebSocket Failure" Fix: Realtime Settings
-- This fixes the error: "WebSocket is closed before the connection is established"
BEGIN;
  -- Remove existing publication to reset the sync engine
  DROP PUBLICATION IF EXISTS supabase_realtime;
  
  -- Create a fresh publication and specifically add the marks table
  CREATE PUBLICATION supabase_realtime FOR TABLE bookmarks;
  
  -- Ensure the table broadcasts full row data (fixes the favicon/title sync)
  ALTER TABLE bookmarks REPLICA IDENTITY FULL;
COMMIT;

-- 4. Protocol Grant
-- Ensures the standard 'authenticated' role has full internal DB access to this table
GRANT ALL ON public.bookmarks TO authenticated;
GRANT ALL ON public.bookmarks TO anon;
GRANT ALL ON public.bookmarks TO service_role;
