<script setup lang="ts">
import { candidats, cheminCandidat } from "#shared/candidats";

// Image d'aperçu des liens partagés (messageries, réseaux sociaux) : sans
// og:image, les services choisissent une photo de candidat au hasard dans la
// page. Le coq est utilisé partout, en URL absolue comme l'exige Open Graph.
const { siteUrl } = useRuntimeConfig().public;
useSeoMeta({
  ogImage: `${siteUrl}/coq.png`,
  ogImageWidth: 1024,
  ogImageHeight: 1024,
  ogImageType: "image/png",
  ogImageAlt: "Coq, logo du site Candidats présidentielle 2027",
  ogType: "website",
  twitterCard: "summary",
  twitterImage: `${siteUrl}/coq.png`,
});

// Ordre alphabétique stable : le footer sert aussi de maillage interne pour le
// référencement, il ne suit donc pas le mélange aléatoire de la page d'accueil.
const candidatsFooter = [...candidats].sort((a, b) =>
  a.nom.localeCompare(b.nom, "fr"),
);

type DoorbellOptions = {
  id: string;
  appKey: string;
  windowLoaded?: boolean;
  hideButton?: boolean;
  language: string;
  strings: Record<string, string>;
};

// Doorbell ne fournit aucune traduction embarquée : `language` sert seulement à
// étiqueter les retours envoyés. Les libellés doivent donc être écrasés un à un.
// Le bouton flottant est masqué : le formulaire s'ouvre via le lien « Contact »
// du pied de page.
const doorbellStrings: Record<string, string> = {
  title: "Nous contacter",
  // Doorbell insère ce texte tel quel en HTML : le style est donc en ligne.
  "intro-text":
    '<p style="margin:0 0 12px;font-size:13px;line-height:1.45;color:#4b5563">Ce site est un projet personnel et indépendant : je ne suis affilié à aucun candidat, parti ou mouvement politique. Une erreur, une source à ajouter, une remarque ? Écrivez-moi.</p>',
  "feedback-button-text": "Contact",
  "feedback-textarea-placeholder": "Votre message…",
  "email-input-placeholder": "Votre adresse e-mail",
  "attach-a-screenshot": "Joindre une capture d'écran",
  "add-attachments-label-button": "Envoyer des fichiers",
  "submit-button-text": "Envoyer",
  "submitting-button-text": "Envoi…",
  "uploading-button-text": "Téléversement…",
  "nps-rating-label": "Quelle note nous donnez-vous ?",
  "nps-rating-bad-label": "Pas terrible",
  "nps-rating-good-label": "Excellent",
  "message-success": "Merci, votre message a bien été envoyé !",
  "message-error-missing-email": "Veuillez indiquer votre adresse e-mail.",
  "message-error-invalid-email": "Cette adresse e-mail n'est pas valide.",
  "message-error-missing-message": "Veuillez écrire un message.",
  "message-error-message-too-short": "Votre message est trop court.",
};

type DoorbellWindow = Window & {
  doorbell?: { show: () => void };
};

const { rouvrir: gererCookies } = useConsentement();

const ouvrirContact = () => {
  (window as DoorbellWindow).doorbell?.show();
};

onMounted(() => {
  type LegacyWindow = Window & {
    doorbellOptions?: DoorbellOptions;
    attachEvent?: (event: string, handler: () => void) => void;
  };

  const w = window as LegacyWindow;
  const d = document;

  const doorbellOptions: DoorbellOptions = {
    id: "14691",
    appKey: "9QqghzW44x1JhGhHQagax1nL0ObUwYNqm47c62hHPZYdMPBkU66IAWIvi7SCpCYi",
    hideButton: true,
    language: "fr",
    strings: doorbellStrings,
  };
  w.doorbellOptions = doorbellOptions;

  let hasLoaded = false;

  const loadDoorbell = () => {
    if (hasLoaded || d.getElementById("doorbellScript")) {
      return;
    }

    hasLoaded = true;
    doorbellOptions.windowLoaded = true;

    const g = d.createElement("script");
    g.id = "doorbellScript";
    g.type = "text/javascript";
    g.crossOrigin = "anonymous";
    g.async = true;
    g.src = `https://embed.doorbell.io/button/${doorbellOptions.id}?t=${Date.now()}`;
    const target = d.head || d.body;
    if (target) {
      target.appendChild(g);
    }
  };

  if (w.attachEvent) {
    w.attachEvent("onload", loadDoorbell);
  } else if (w.addEventListener) {
    w.addEventListener("load", loadDoorbell, false);
  } else {
    loadDoorbell();
  }

  if (d.readyState === "complete") {
    loadDoorbell();
  }
});
</script>

<template>
  <UApp>
    <div class="min-h-screen flex flex-col">
      <NuxtRouteAnnouncer />
      <AppHeader />
      <main class="flex-1">
        <NuxtPage />
      </main>
      <footer class="px-4 py-6 text-center text-sm">
        <nav
          class="mx-auto mb-6 max-w-5xl border-t border-gray-200 pt-6 text-left"
          aria-label="Liste des candidats"
        >
          <p
            class="mb-3 text-center text-xs font-semibold uppercase tracking-wide opacity-70"
          >
            Candidats à la présidentielle 2027
          </p>
          <ul
            class="grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-3 lg:grid-cols-4"
          >
            <li v-for="candidat in candidatsFooter" :key="candidat.id">
              <NuxtLink
                :to="cheminCandidat(candidat.id)"
                class="opacity-80 hover:opacity-100 hover:underline"
              >
                {{ candidat.nom }}
                <span class="opacity-60">({{ candidat.parti }})</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <p
          class="mb-2 text-base tracking-widest uppercase font-extrabold opacity-90"
        >
          <span class="fr-cocarde" />
        </p>
        <p class="opacity-80">
          <NuxtLink to="/a-propos">À propos</NuxtLink>
          ·
          <NuxtLink to="/faq">Foire aux questions</NuxtLink>
          ·
          <NuxtLink to="/soutenir">Soutenir</NuxtLink>
          ·
          <button type="button" class="hover:underline" @click="ouvrirContact">
            Contact
          </button>
          ·
          <button type="button" class="hover:underline" @click="gererCookies">
            Gérer les cookies
          </button>
          · La politique c'est chiant mais c'est important ·
          <NuxtLink to="https://github.com/maximerat/politchique"
            >GitHub</NuxtLink
          >
        </p>
      </footer>
      <BandeauConsentement />
    </div>
  </UApp>
</template>
