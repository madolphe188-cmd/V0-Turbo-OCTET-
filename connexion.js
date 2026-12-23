(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const app = window.TurboOctet || {};
  const supabase = app.supabase;

  const form = $("#auth-form");
  const tabs = $("#auth-tabs");
  const feedback = $("#auth-feedback");

  const fullNameField = $("#fullname-field");
  const emailField = $("#email-field");
  const confirmField = $("#confirm-field");
  const forgotRow = $("#forgot-row");
  const socialArea = $("#social-area");

  const emailInput = $("#email");
  const passwordInput = $("#password");
  const confirmInput = $("#confirm-password");

  const submitButton = $("#submit-button");
  const submitLabel = $("#submit-label");
  const configurationNotice = $("#configuration-notice");

  let mode = "login";

  const params = new URLSearchParams(window.location.search);
  const requestedMode = params.get("mode");

  $("#current-year").textContent = new Date().getFullYear();


  // Empêche une redirection vers un site extérieur.
  function getSafeNextPage() {
    const requested = params.get("next");

    if (!requested) return "index.html";

    try {
      const url = new URL(requested, window.location.href);

      if (url.origin !== window.location.origin) {
        return "index.html";
      }

      if (url.pathname.endsWith("/connexion.html")) {
        return "index.html";
      }

      return `${url.pathname}${url.search}${url.hash}`;

    } catch (_) {
      return "index.html";
    }
  }

  const nextPage = getSafeNextPage();
  const nextUrl = new URL(nextPage, window.location.href).href;


  // Messages d'information.
  function showFeedback(message, type = "info") {
    feedback.textContent = message;
    feedback.className = `auth-feedback ${type}`;
    feedback.hidden = false;
  }

  function clearFeedback() {
    feedback.hidden = true;
    feedback.textContent = "";
    feedback.className = "auth-feedback";
  }


  // Changement entre connexion, inscription et récupération.
  function setMode(nextMode) {
    mode = nextMode;
    clearFeedback();

    const isLogin = mode === "login";
    const isSignup = mode === "signup";
    const isRecovery = mode === "recovery";

    tabs.hidden = isRecovery;

    fullNameField.hidden = !isSignup;
    emailField.hidden = isRecovery;
    confirmField.hidden = isLogin;

    forgotRow.hidden = !isLogin;
    socialArea.hidden = isRecovery;

    emailInput.required = !isRecovery;
    passwordInput.required = true;
    confirmInput.required = !isLogin;

    passwordInput.autocomplete =
      isLogin ? "current-password" : "new-password";

    passwordInput.placeholder = isRecovery
      ? "Votre nouveau mot de passe"
      : "Votre mot de passe";

    $("label[for='password']").textContent = isRecovery
      ? "Nouveau mot de passe"
      : "Mot de passe";

    $("#password-hint").textContent =
      isLogin ? "" : "8 caractères minimum";

    $("#auth-title").textContent = isLogin
      ? "Bon retour parmi nous"
      : isSignup
        ? "Créez votre espace"
        : "Nouveau mot de passe";

    $("#auth-subtitle").textContent = isLogin
      ? "Connectez-vous pour continuer votre apprentissage."
      : isSignup
        ? "Quelques informations pour commencer."
        : "Choisissez un nouveau mot de passe pour votre compte.";

    submitLabel.textContent = isLogin
      ? "Se connecter"
      : isSignup
        ? "Créer mon compte"
        : "Enregistrer le mot de passe";

    tabs.querySelectorAll("[data-mode]").forEach((tab) => {
      const active = tab.dataset.mode === mode;

      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }


  // État de chargement.
  function setLoading(isLoading, label) {
    submitButton.disabled = isLoading;

    submitLabel.textContent = isLoading
      ? label
      : mode === "login"
        ? "Se connecter"
        : mode === "signup"
          ? "Créer mon compte"
          : "Enregistrer le mot de passe";

    document.querySelectorAll(
      ".social-button, .auth-tab, #forgot-password, #toggle-password"
    ).forEach((button) => {
      button.disabled = isLoading;
    });
  }


  // Traduction des erreurs usuelles.
  function friendlyError(error) {
    const message = String(error?.message || "");

    if (/invalid login credentials/i.test(message)) {
      return "Adresse e-mail ou mot de passe incorrect.";
    }

    if (/email not confirmed/i.test(message)) {
      return "Confirmez d’abord votre adresse e-mail depuis le message reçu.";
    }

    if (/already registered|user already/i.test(message)) {
      return "Impossible de créer ce compte avec cette adresse. Essayez de vous connecter.";
    }

    if (/password.*(length|characters|short)/i.test(message)) {
      return "Le mot de passe est trop court. Utilisez au moins 8 caractères.";
    }

    if (/rate limit|too many requests/i.test(message)) {
      return "Trop de tentatives. Réessayez un peu plus tard.";
    }

    if (/provider is not enabled|unsupported provider/i.test(message)) {
      return "Cette méthode de connexion n’est pas encore activée dans Supabase.";
    }

    return message ||
      "Une erreur est survenue. Vérifiez votre connexion puis réessayez.";
  }


  function requireSupabase() {
    if (supabase) return true;

    showFeedback(
      app.supabaseError ||
      "L’authentification n’est pas encore configurée. Complétez supabase-config.js.",
      "error"
    );

    return false;
  }


  // Connexion par e-mail.
  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({
      email: emailInput.value.trim().toLowerCase(),
      password: passwordInput.value
    });

    if (error) throw error;

    window.location.replace(nextUrl);
  }


  // Création d'un compte.
  async function signUp() {
    const fullName = $("#full-name").value.trim();
    const password = passwordInput.value;

    if (password.length < 8) {
      throw new Error("Utilisez un mot de passe d’au moins 8 caractères.");
    }

    if (password !== confirmInput.value) {
      throw new Error("Les deux mots de passe ne correspondent pas.");
    }

    const { data, error } = await supabase.auth.signUp({
      email: emailInput.value.trim().toLowerCase(),
      password,

      options: {
        data: {
          full_name: fullName
        },

        emailRedirectTo: nextUrl
      }
    });

    if (error) throw error;

    if (data.session) {
      window.location.replace(nextUrl);
      return;
    }

    setMode("login");

    showFeedback(
      "Compte créé. Consultez votre boîte e-mail pour confirmer votre adresse avant de vous connecter.",
      "success"
    );
  }


  // Modification du mot de passe après réinitialisation.
  async function updatePassword() {
    if (passwordInput.value.length < 8) {
      throw new Error("Utilisez un mot de passe d’au moins 8 caractères.");
    }

    if (passwordInput.value !== confirmInput.value) {
      throw new Error("Les deux mots de passe ne correspondent pas.");
    }

    const { error } = await supabase.auth.updateUser({
      password: passwordInput.value
    });

    if (error) throw error;

    showFeedback(
      "Mot de passe mis à jour. Ouverture de votre espace…",
      "success"
    );

    window.setTimeout(() => {
      window.location.replace(nextUrl);
    }, 900);
  }


  // Connexion Google ou Apple.
  async function startOAuth(provider) {
    if (!requireSupabase()) return;

    setLoading(true, "Redirection…");

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,

        options: {
          redirectTo: nextUrl
        }
      });

      if (error) throw error;

    } catch (error) {
      showFeedback(friendlyError(error), "error");
      setLoading(false);
    }
  }


  // Soumission principale.
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearFeedback();

    if (!requireSupabase()) return;

    setLoading(
      true,
      mode === "login"
        ? "Connexion…"
        : mode === "signup"
          ? "Création…"
          : "Mise à jour…"
    );

    try {
      if (mode === "login") {
        await signIn();
      } else if (mode === "signup") {
        await signUp();
      } else {
        await updatePassword();
      }

    } catch (error) {
      showFeedback(friendlyError(error), "error");

    } finally {
      setLoading(false);
    }
  });


  // Onglets.
  tabs.querySelectorAll("[data-mode]").forEach((tab) => {
    tab.addEventListener("click", () => {
      setMode(tab.dataset.mode);
    });
  });


  // Mot de passe oublié.
  $("#forgot-password").addEventListener("click", async () => {
    clearFeedback();

    if (!requireSupabase()) return;

    const email = emailInput.value.trim().toLowerCase();

    if (!email) {
      showFeedback(
        "Saisissez votre adresse e-mail pour recevoir le lien de réinitialisation.",
        "error"
      );

      emailInput.focus();
      return;
    }

    if (!emailInput.checkValidity()) {
      showFeedback(
        "Vérifiez le format de votre adresse e-mail.",
        "error"
      );

      emailInput.focus();
      return;
    }

    setLoading(true, "Envoi…");

    try {
      const recoveryUrl = new URL(
        window.location.pathname,
        window.location.origin
      );

      recoveryUrl.searchParams.set("mode", "recovery");

      const { error } =
        await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: recoveryUrl.href
        });

      if (error) throw error;

      showFeedback(
        "Si un compte correspond à cette adresse, un lien de réinitialisation vous sera envoyé.",
        "success"
      );

    } catch (error) {
      showFeedback(friendlyError(error), "error");

    } finally {
      setLoading(false);
    }
  });


  // Boutons de connexion sociale.
  $("#google-login").addEventListener("click", () => {
    startOAuth("google");
  });

  $("#apple-login").addEventListener("click", () => {
    startOAuth("apple");
  });


  // Afficher ou masquer le mot de passe.
  $("#toggle-password").addEventListener("click", () => {
    const visible = passwordInput.type === "password";

    passwordInput.type = visible ? "text" : "password";

    $("#toggle-password").textContent =
      visible ? "Masquer" : "Afficher";

    $("#toggle-password").setAttribute(
      "aria-pressed",
      String(visible)
    );

    $("#toggle-password").setAttribute(
      "aria-label",
      visible
        ? "Masquer le mot de passe"
        : "Afficher le mot de passe"
    );
  });


  // État initial.
  if (requestedMode === "recovery") {
    setMode("recovery");
  } else {
    setMode("login");
  }

  if (!app.supabaseConfigured) {
    configurationNotice.hidden = false;

    if (app.supabaseError) {
      showFeedback(app.supabaseError, "error");
    } else if (params.get("config") === "error") {
      showFeedback(
        "Le service de connexion ne peut pas démarrer. Vérifiez le chargement du SDK et les paramètres Supabase.",
        "error"
      );
    }
  }


  // Détection de la session et du retour de récupération.
  if (supabase) {

    supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setMode("recovery");
      }
    });

    supabase.auth.getSession()
      .then(({ data, error }) => {

        if (error) {
          showFeedback(friendlyError(error), "error");
          return;
        }

        if (data.session && requestedMode !== "recovery") {
          window.location.replace(nextUrl);
        }

      })
      .catch((error) => {
        showFeedback(friendlyError(error), "error");
      });
  }

})();