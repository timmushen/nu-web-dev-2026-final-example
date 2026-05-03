<script setup>
const appConfig = useAppConfig()

const links = [
  { label: 'Home',      to: '/' },
  { label: 'About',     to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact',   to: '/contact' }
]

const columns = [
  {
    label: 'Site',
    links: [
      { label: 'Home',      to: '/' },
      { label: 'About',     to: '/about' },
      { label: 'Portfolio', to: '/portfolio' },
      { label: 'Contact',   to: '/contact' }
    ]
  },
  {
    label: 'Resources',
    links: [
      { label: 'Nuxt',    to: 'https://nuxt.com',      target: '_blank' },
      { label: 'Nuxt UI', to: 'https://ui.nuxt.com',  target: '_blank' },
      { label: 'Tailwind', to: 'https://tailwindcss.com', target: '_blank' }
    ]
  }
]
</script>

<template>
  <UHeader :title="appConfig.site.name">
    <UNavigationMenu :items="links" variant="link" highlight />

    <template #body>
      <UNavigationMenu :items="links" orientation="vertical" />
    </template>
  </UHeader>

  <UMain>
    <slot />
  </UMain>

  <UFooter>
    <template #top>
      <UContainer class="py-12 grid grid-cols-1 gap-10 md:grid-cols-4">
        <div class="md:col-span-2">
          <p class="font-semibold text-lg">{{ appConfig.site.name }}</p>
          <p class="mt-2 text-sm text-(--ui-text-muted)">{{ appConfig.site.tagline }}</p>
        </div>
        <div v-for="col in columns" :key="col.label">
          <p class="text-sm font-semibold">{{ col.label }}</p>
          <ul class="mt-3 space-y-2">
            <li v-for="link in col.links" :key="link.label">
              <ULink
                :to="link.to"
                :target="link.target"
                class="text-sm text-(--ui-text-muted) hover:text-(--ui-text)"
              >
                {{ link.label }}
              </ULink>
            </li>
          </ul>
        </div>
      </UContainer>
    </template>

    <template #left>
      <p class="text-sm text-(--ui-text-muted)">
        © {{ new Date().getFullYear() }} {{ appConfig.site.name }}
      </p>
    </template>

    <template #right>
      <UButton
        to="https://github.com"
        target="_blank"
        icon="i-simple-icons-github"
        color="neutral"
        variant="ghost"
        aria-label="GitHub"
      />
    </template>
  </UFooter>
</template>