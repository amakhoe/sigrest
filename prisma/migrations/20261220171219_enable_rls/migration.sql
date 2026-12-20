-- Block Supabase's public REST API (anon / authenticated roles) from these tables.
-- Prisma connects as the table owner, which bypasses RLS, so the app is unaffected.
ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "hospitals" ENABLE ROW LEVEL SECURITY;
