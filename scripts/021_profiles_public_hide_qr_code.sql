-- ─────────────────────────────────────────────────────────────────────────────
-- 021_profiles_public_hide_qr_code.sql
--
-- qr_code es credencial de asistencia (UUID). No debe ser enumerable vía REST
-- en profiles_public ni en grants de columna para anon/authenticated.
--
--   - Sacar qr_code de profiles_public y de GRANT SELECT de columna.
--   - RPC member_profile_by_qr_code: lookup puntual por código (sin listar).
--
-- Escáner /admin y el dueño del perfil siguen leyendo qr_code vía tabla
-- profiles (RLS admin / own row).
--
-- Requiere 018 aplicado. Idempotente.
-- ─────────────────────────────────────────────────────────────────────────────

CREATE OR REPLACE VIEW public.profiles_public
WITH (security_invoker = true) AS
SELECT
  id,
  full_name,
  avatar_url,
  bio,
  github_url,
  linkedin_url,
  twitter_url,
  created_at,
  huevsite_username
FROM public.profiles;

REVOKE ALL ON public.profiles_public FROM anon, authenticated;
GRANT SELECT ON public.profiles_public TO anon, authenticated;

COMMENT ON VIEW public.profiles_public IS
  'Public-safe slice of profiles (sin email, is_admin ni qr_code). security_invoker=true.';

REVOKE SELECT ON public.profiles FROM anon;
REVOKE SELECT ON public.profiles FROM authenticated;

GRANT SELECT (
  id,
  full_name,
  avatar_url,
  bio,
  github_url,
  linkedin_url,
  twitter_url,
  created_at,
  huevsite_username
) ON public.profiles TO anon, authenticated;

-- Lookup puntual para /miembro?code=… (anon + auth). No expone listados de QR.
CREATE OR REPLACE FUNCTION public.member_profile_by_qr_code(p_qr_code TEXT)
RETURNS TABLE (
  full_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  huevsite_username TEXT,
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF p_qr_code IS NULL
     OR p_qr_code !~ '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$'
  THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    p.full_name,
    p.bio,
    p.avatar_url,
    p.github_url,
    p.linkedin_url,
    p.twitter_url,
    p.huevsite_username,
    p.created_at
  FROM public.profiles p
  WHERE p.qr_code = p_qr_code
  LIMIT 1;
END;
$$;

REVOKE ALL ON FUNCTION public.member_profile_by_qr_code(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.member_profile_by_qr_code(TEXT) TO anon, authenticated;

COMMENT ON FUNCTION public.member_profile_by_qr_code(TEXT) IS
  'Devuelve columnas públicas de un miembro por qr_code (lookup exacto). No lista QR.';