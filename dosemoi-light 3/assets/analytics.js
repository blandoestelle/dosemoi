/* ============================================================
   ANALYTICS — Umami (mesure d'audience respectueuse, sans cookies)
   ============================================================
   Pour ACTIVER le suivi :
   1. Allez sur https://cloud.umami.is et créez un compte gratuit
      (10 000 événements/mois offerts — largement suffisant au début)
   2. Cliquez sur "Add website" et entrez l'URL où sera publié DoseMoi
   3. Dans la page "Tracking code" de votre site, vous verrez :
        <script async src="https://cloud.umami.is/script.js"
                data-website-id="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"></script>
   4. Recopiez ces deux valeurs ci-dessous (entre les guillemets) :
   ============================================================ */

(function () {
  const UMAMI_SCRIPT     = "";   // ← collez l'URL src ici (ex: "https://cloud.umami.is/script.js")
  const UMAMI_WEBSITE_ID = "";   // ← collez votre data-website-id ici

  // Désactivé automatiquement tant que vous n'avez pas rempli les 2 valeurs.
  if (!UMAMI_SCRIPT || !UMAMI_WEBSITE_ID) return;

  // Ne pas tracker en local (fichier file:// ou localhost)
  const host = location.hostname;
  if (location.protocol === "file:" || host === "localhost" || host === "127.0.0.1") return;

  const s = document.createElement("script");
  s.async = true;
  s.defer = true;
  s.src = UMAMI_SCRIPT;
  s.setAttribute("data-website-id", UMAMI_WEBSITE_ID);
  document.head.appendChild(s);
})();
