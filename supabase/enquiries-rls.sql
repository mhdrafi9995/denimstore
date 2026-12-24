-- ============================================================================
-- Denim Store Kochi — Wholesale Enquiries RLS (Public INSERT Only)
-- Uses existing public.enquiries table (no duplicate tables, no sample rows).
-- Keeps customer data PRIVATE from public visitors (anon cannot SELECT/UPDATE/DELETE).
-- Allows public visitors to INSERT valid enquiries with status = 'New' only.
-- ============================================================================

-- Remove all existing public privileges first, then grant INSERT only
REVOKE ALL ON TABLE public.enquiries FROM anon;
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON TABLE public.enquiries TO anon;

-- Enable Row Level Security
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Remove any public SELECT policy so customer data stays private
DROP POLICY IF EXISTS "Public read enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Allow public select enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.enquiries;

-- Public visitors: INSERT ONLY (no SELECT, UPDATE, or DELETE)
DROP POLICY IF EXISTS "Public submit enquiries" ON public.enquiries;
CREATE POLICY "Public submit enquiries"
ON public.enquiries
FOR INSERT
TO anon
WITH CHECK (
  length(trim(shop_name)) >= 2
  AND length(trim(mobile)) >= 8
  AND length(trim(location)) >= 2
  AND length(trim(coalesce(category, ''))) >= 2
  AND coalesce(status, 'New') = 'New'
);

-- Keep authenticated Admin Dashboard access intact
DROP POLICY IF EXISTS "Admin read enquiries" ON public.enquiries;
CREATE POLICY "Admin read enquiries"
ON public.enquiries
FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Admin update enquiries" ON public.enquiries;
CREATE POLICY "Admin update enquiries"
ON public.enquiries
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Admin delete enquiries" ON public.enquiries;
CREATE POLICY "Admin delete enquiries"
ON public.enquiries
FOR DELETE
TO authenticated
USING (true);
