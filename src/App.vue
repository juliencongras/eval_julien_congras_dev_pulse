<template>
  <main>
    <div>
      <p>Affichées : {{ cves_displayed }}</p>
      <p>Critiques (CVSS >= 9) : {{ critical_cves }}</p>
      <p>A patcher : {{ watched_cves }}</p>
    </div>
  </main>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import cves from './data/cves.json';
  import { normalizeCveItem } from './composables/useCveFeed';

  const cleaned_cves = ref(normalizeCveItem(cves));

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