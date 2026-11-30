-- Nexus Sentinel: Database Isolation & Row-Level Security (PostgreSQL / Supabase)
-- Separate roles for public users vs. private owner administration.

CREATE ROLE ftn_public_anon NOLOGIN;
CREATE ROLE ftn_owner_admin NOLOGIN;

-- Public schema table (read-only catalog)
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC;
GRANT SELECT ON TABLE public.public_tool_catalog TO ftn_public_anon;

-- Private infrastructure schema (completely inaccessible to public_anon)
CREATE SCHEMA IF NOT EXISTS private_ops;
REVOKE ALL ON SCHEMA private_ops FROM PUBLIC;
REVOKE ALL ON SCHEMA private_ops FROM ftn_public_anon;
GRANT USAGE ON SCHEMA private_ops TO ftn_owner_admin;

-- Example Row-Level Security for any multi-user public table
ALTER TABLE IF EXISTS public.user_saved_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS user_owns_row ON public.user_saved_items;
CREATE POLICY user_owns_row ON public.user_saved_items
  USING (user_id = current_setting('app.current_user_id', true))
  WITH CHECK (user_id = current_setting('app.current_user_id', true));
