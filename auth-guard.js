(() => {
  "use strict";

  const app = window.TurboOctet;
  if (!app) return;

  // Le dossier racine est dérivé du vrai chemin du script : cela fonctionne
  // aussi depuis les pages des simulateurs placées dans des sous-dossiers.
  const guardScriptUrl = document.currentScript?.src ||
    new URL("auth-guard.js", window.location.href).href;
  const appBaseUrl = new URL(".", guardScriptUrl);

  const loginLink = document.getElementById("auth-login-link");
  const sessionControl = document.getElementById("session-control");
  const emailNode = document.getElementById("auth-user-email");

  function updateAccountUi(session) {
    const connected = Boolean(session);
    if (loginLink) loginLink.hidden = connected;
    if (sessionControl) sessionControl.hidden = !connected;
    if (emailNode && session) {
      emailNode.textContent = session.user?.email || "Compte connecté";
    }
  }

  // Tant que Supabase n'est pas renseigné, l'application reste consultable.
  // Le lien de connexion reste visible, mais aucun faux compte n'est affiché.
  if (!app.supabaseConfigPresent) {
    updateAccountUi(null);
    console.info("TurboOctet : mode libre, authentification non configurée.");
    return;
  }

  function openLogin(extra = {}) {
    const loginUrl = new URL("connexion.html", appBaseUrl);
    Object.entries(extra).forEach(([key, value]) => {
      loginUrl.searchParams.set(key, value);
    });
    window.location.replace(loginUrl.href);
  }

  // Si une configuration est fournie mais que le SDK ne démarre pas,
  // expliquer l'erreur sur la page de connexion au lieu d'une page blanche.
  if (!app.supabaseConfigured || !app.supabase) {
    openLogin({ config: "error" });
    return;
  }

  const style = document.createElement("style");
  style.textContent = "html.turbo-auth-pending body{visibility:hidden!important}";
  document.head.appendChild(style);
  document.documentElement.classList.add("turbo-auth-pending");

  function redirectToLogin() {
    const currentPage = window.location.pathname +
      window.location.search + window.location.hash;
    openLogin({ next: currentPage });
  }

  function revealPage(session) {
    updateAccountUi(session);
    document.documentElement.classList.remove("turbo-auth-pending");
  }

  app.supabase.auth.getSession()
    .then(({ data, error }) => {
      if (error || !data?.session) {
        redirectToLogin();
        return;
      }
      revealPage(data.session);
    })
    .catch(redirectToLogin);

  app.supabase.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") {
      redirectToLogin();
      return;
    }
    if (event === "SIGNED_IN" && session) {
      revealPage(session);
    }
  });

  document.addEventListener("click", async (event) => {
    const origin = event.target instanceof Element ? event.target : event.target?.parentElement;
    const button = origin?.closest("[data-auth-logout]");
    if (!button) return;

    event.preventDefault();
    button.disabled = true;
    button.textContent = "Déconnexion…";

    try {
      const { error } = await app.supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      button.disabled = false;
      button.textContent = "Déconnexion";
      console.error("Erreur de déconnexion :", error?.message || error);
    }
  });
})();
