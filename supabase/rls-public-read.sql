-- ============================================================================
-- Denim Store Kochi — Secure Public Read-Only Permissions (Supabase)
-- Run this once in: Supabase Dashboard → SQL Editor → New Query → Run
-- Does NOT create any duplicate tables or sample products.
-- Does NOT allow anonymous INSERT, UPDATE, or DELETE.
-- ============================================================================

-- 1. Allow the public "anon" role to ONLY read (SELECT) from public."Table"
GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON public."Table" TO anon;

-- 2. Enable Row Level Security (keeps table protected)
ALTER TABLE public."Table" ENABLE ROW LEVEL SECURITY;

-- 3. Drop old policy if re-running, then allow public read-only for active products
--    (Admin Dashboard manages visibility via Status/Satus; Stock may default to 0)
DROP POLICY IF EXISTS "Public read in-stock products" ON public."Table";

CREATE POLICY "Public read in-stock products"
ON public."Table"
FOR SELECT
TO anon, authenticated
USING (
  COALESCE("Satus", true) = true
);

-- 4. Allow public read-only access to images inside bucket "PRODUCT PHOTOS"
--    (Skip if bucket "PRODUCT PHOTOS" is already marked Public in Storage settings)
DROP POLICY IF EXISTS "Public read PRODUCT PHOTOS" ON storage.objects;

CREATE POLICY "Public read PRODUCT PHOTOS"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (bucket_id = 'PRODUCT PHOTOS');
