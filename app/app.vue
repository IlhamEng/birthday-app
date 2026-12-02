<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  if (import.meta.dev) {
    void runDevAssetAudit()
  }
})
</script>

<template>
  <div class="min-h-dvh antialiased">
    <NuxtPage />
  </div>
</template>
