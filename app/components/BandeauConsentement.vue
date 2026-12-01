<script setup lang="ts">
const { bandeauVisible, initialiser, accepter, refuser } = useConsentement();

onMounted(initialiser);
</script>

<template>
  <div
    v-if="bandeauVisible"
    class="fr-consentement"
    role="region"
    aria-label="Consentement à la mesure d'audience"
  >
    <p class="text-sm">
      Avec votre accord, ce site utilise <strong>Google Analytics</strong> pour
      compter les visites et savoir quelles pages sont lues. Aucune publicité,
      et vos réponses au quiz ne sont jamais transmises.
      <NuxtLink to="/a-propos#donnees" class="underline">En savoir plus</NuxtLink>
    </p>
    <div class="flex shrink-0 gap-2">
      <button type="button" class="fr-consentement__bouton" @click="refuser">
        Refuser
      </button>
      <button type="button" class="fr-consentement__bouton" @click="accepter">
        Accepter
      </button>
    </div>
  </div>
</template>

<style scoped>
.fr-consentement {
  position: fixed;
  left: 1rem;
  right: 1rem;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  z-index: 70;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 48rem;
  margin: 0 auto;
  padding: 1rem 1.1rem;
  background: #ffffff;
  border: 2px solid var(--fr-ink);
  border-radius: 6px;
  box-shadow: 6px 6px 0 0 rgba(11, 18, 32, 1);
}

@media (min-width: 640px) {
  .fr-consentement {
    flex-direction: row;
    align-items: center;
  }
}

/* Les deux boutons ont le même poids visuel : refuser doit être aussi simple
   qu'accepter (recommandation CNIL). */
.fr-consentement__bouton {
  padding: 0.5rem 1rem;
  border: 2px solid var(--fr-bleu);
  border-radius: 4px;
  background: var(--fr-bleu);
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}

.fr-consentement__bouton:hover {
  filter: brightness(1.15);
}
</style>
