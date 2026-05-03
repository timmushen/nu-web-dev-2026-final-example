<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' }
})
</script>

<template>
  <div class="rounded-xl border border-neutral-200 bg-white p-6">
    <h3 class="font-semibold text-lg">{{ title }}</h3>
    <p v-if="description" class="mt-2 text-sm text-neutral-500">{{ description }}</p>
    <slot />
  </div>
</template>