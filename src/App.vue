<template>
  <main>
    <div class="flex">
      <div class="badge badge-soft badge-primary">Affichées : {{ cves_displayed }}</div>
      <div class="badge badge-soft badge-error">Critiques (CVSS >= 9) : {{ critical_cves }}</div>
      <div class="badge badge-soft badge-warning">A patcher : {{ watched_cves }}</div>
    </div>

    <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
      <h2>Déclarer une alerte interne</h2>

      <label class="label">Identifiant CVE *</label>
      <input type="text" class="input" />

      <label class="label">Titre *</label>
      <input type="text" class="input" />

      <label class="label">Score CVSS</label>
      <input type="text" class="input" />

      <label class="label">Stack concernée</label>
        <select type="text" class="input select" placeholder="Stack technique">
          <option v-for="stack in authorised_stack">{{ stack }}</option>
        </select>
      
      <label class="label">Déscription technique</label>
      <input type="text" class="input" />

      <button class="btn btn-primary">Déclarer l'alerte</button>
    </fieldset>

    <div>
      <h2 class="">Flux des vulnérabilités</h2>

      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box border p-4 flex">
        <label class="label">Recherche (ID ou titre)</label>
        <input type="text" class="input" placeholder="Ex. CVE-2026 ou XSS..." />

        <label class="label">Sévérité</label>
        <select type="text" class="input select" placeholder="Sévérités">
          <option>Toutes les sévérités</option>
        </select>

        <label class="label">Stack technique</label>
        <select type="text" class="input select" placeholder="Stack technique">
          <option v-for="stack in authorised_stack">{{ stack }}</option>
        </select>

        <label class="label">
          <input type="checkbox" class="checkbox" />
          Afficher uniquement "A patcher"
        </label>
      </fieldset>

      <div v-for="cve in cleaned_cves" class="card card-border bg-base-100 w-96">
        <div class="card-body">
          <div>
            <div class="badge badge-ghost">{{ cve.id }}</div>
            <div class="badge badge-ghost">{{ cve.stack }}</div>
            <p>CVSS : {{ cve.cvss }}</p>
          </div>
          <h2 class="card-title">{{ cve.title }}</h2>
          <p>{{ cve.description }}</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary">A patcher</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="cves_displayed <= 0">
      Aucune CVE ne correspond aux critères sélectionnés.
      <button class="btn">Réinitialiser les filtres</button>
    </div>
  </main>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import cves from './data/cves.json';
  import { normalizeCveItem } from './composables/useCveFeed';

  const cleaned_cves = ref(normalizeCveItem(cves));
  const authorised_stack = ["Vue", "Node.js", "Docker", "SQL", "Autre"];

  //Placeholder until I get the filtering system
  const cves_displayed = computed(() => cleaned_cves.value.length);
  const critical_cves = computed(() => {
    var count = 0;
    for(const x of cleaned_cves.value){
      if(x.cvss >= 9){
        count += 1;
      }
    }
    return count;
  });
  //placeholder at zero for now.
  const watched_cves = computed(() => 0);

  //test to see if the cvss changes to 0
  console.log(cleaned_cves.value[2]);
  
</script>