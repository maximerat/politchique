// Consentement à la mesure d'audience (Google Analytics).
//
// La CNIL impose un accord préalable avant de déposer les cookies de Google
// Analytics : le script n'est donc chargé qu'après un clic sur « Accepter ».
// Le choix est mémorisé dans le navigateur ; « Gérer les cookies », en pied de
// page, permet d'y revenir.

type Choix = "accepte" | "refuse";

const CLE = "consentement-mesure-audience";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function lireChoix(): Choix | null {
  try {
    const valeur = localStorage.getItem(CLE);
    return valeur === "accepte" || valeur === "refuse" ? valeur : null;
  } catch {
    return null;
  }
}

function enregistrerChoix(choix: Choix) {
  try {
    localStorage.setItem(CLE, choix);
  } catch {
    // Stockage indisponible (navigation privée stricte) : le choix vaut pour
    // la visite en cours seulement.
  }
}

function chargerAnalytics(id: string) {
  const w = window as GtagWindow;
  if (!id || w.gtag) return;

  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag.js attend l'objet `arguments` lui-même, pas un tableau.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", id);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);
}

// Retire les cookies _ga déjà posés quand le visiteur revient sur son accord.
function supprimerCookiesAnalytics() {
  const domaines = ["", location.hostname, `.${location.hostname.replace(/^www\./, "")}`];
  for (const cookie of document.cookie.split(";")) {
    const nom = cookie.split("=")[0]!.trim();
    if (!nom.startsWith("_ga")) continue;
    for (const domaine of domaines) {
      document.cookie = `${nom}=; Max-Age=0; path=/${domaine ? `; domain=${domaine}` : ""}`;
    }
  }
}

export function useConsentement() {
  const id = useRuntimeConfig().public.gaId as string;
  const choix = useState<Choix | null>("consentement-choix", () => null);
  const bandeauVisible = useState("consentement-bandeau", () => false);

  function initialiser() {
    choix.value = lireChoix();
    bandeauVisible.value = choix.value === null;
    if (choix.value === "accepte") chargerAnalytics(id);
  }

  function accepter() {
    choix.value = "accepte";
    enregistrerChoix("accepte");
    bandeauVisible.value = false;
    chargerAnalytics(id);
  }

  function refuser() {
    const avait = choix.value === "accepte";
    choix.value = "refuse";
    enregistrerChoix("refuse");
    bandeauVisible.value = false;
    supprimerCookiesAnalytics();
    // gtag.js ne se décharge pas : on recharge la page pour l'arrêter.
    if (avait) location.reload();
  }

  const rouvrir = () => (bandeauVisible.value = true);

  return { choix, bandeauVisible, initialiser, accepter, refuser, rouvrir };
}
