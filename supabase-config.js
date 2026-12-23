(() => {
  "use strict";

  // Utiliser la clé publique (publishable ou anon).
  // NE JAMAIS mettre une clé service_role ou secret ici.
  const SUPABASE_URL = "https://VOTRE_PROJECT_REF.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "VOTRE_CLE_PUBLISHABLE_OU_ANON";

  const isConfigured =
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("VOTRE_") &&
    SUPABASE_PUBLISHABLE_KEY.length > 20 &&
    !SUPABASE_PUBLISHABLE_KEY.includes("VOTRE_");

  window.TurboOctet = window.TurboOctet || {};
  window.TurboOctet.supabase = null;
  window.TurboOctet.supabaseConfigured = false;
  window.TurboOctet.supabaseConfigPresent = isConfigured;
  window.TurboOctet.supabaseError = null;

  if (!isConfigured) return;

  if (!window.supabase ||
      typeof window.supabase.createClient !== "function") {
    window.TurboOctet.supabaseError =
      "Le SDK Supabase n'a pas pu être chargé.";
    return;
  }

  try {
    window.TurboOctet.supabase = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY,
      {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: true,
          flowType: "pkce"
        }
      }
    );

    window.TurboOctet.supabaseConfigured = true;

  } catch (error) {
    window.TurboOctet.supabaseError =
      error.message || "Initialisation Supabase impossible.";
  }
})();