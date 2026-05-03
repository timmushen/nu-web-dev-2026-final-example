<script setup>
useHead({
  title: 'About — Atlas Studio',
  meta: [
    { name: 'description', content: 'A studio that takes craft, accessibility, and maintainability seriously.' }
  ]
})

const principles = [
  {
    title: 'Calm interfaces',
    description: 'We design for focus, not for engagement. Less chrome, fewer distractions.',
    icon: 'i-lucide-feather'
  },
  {
    title: 'Performance is a feature',
    description: 'Bundle budgets, image discipline, and SSR by default. Speed is part of the product.',
    icon: 'i-lucide-gauge'
  },
  {
    title: 'Accessible by default',
    description: 'Semantic markup, keyboard support, and color contrast — checked, not assumed.',
    icon: 'i-lucide-accessibility'
  },
  {
    title: 'Boring tech, on purpose',
    description: 'Nuxt, Tailwind, Postgres. We pick mature tools so the interesting work is the product.',
    icon: 'i-lucide-package-check'
  }
]

const team = [
  { name: 'Avery Lin',   role: 'Design lead',      avatar: 'https://i.pravatar.cc/120?img=15' },
  { name: 'Marco Reyes', role: 'Engineering lead', avatar: 'https://i.pravatar.cc/120?img=33' },
  { name: 'Hana Okafor', role: 'Brand & writing',  avatar: 'https://i.pravatar.cc/120?img=47' }
]
</script>

<template>
  <UContainer class="py-12 space-y-16">
    <UPageHeader
      headline="About"
      title="A studio of three, working in the open."
      description="We started Atlas in 2022 to do thoughtful product work without the overhead of a big agency."
    />

    <UPageBody>
      <UPageSection title="What we believe" description="The principles that show up in every project.">
        <UPageGrid>
          <UPageCard
            v-for="p in principles"
            :key="p.title"
            :title="p.title"
            :description="p.description"
            :icon="p.icon"
            variant="subtle"
          />
        </UPageGrid>
      </UPageSection>

      <UPageSection title="The team" description="Three people, full-time.">
        <UPageGrid>
          <UUser
            v-for="m in team"
            :key="m.name"
            :name="m.name"
            :description="m.role"
            :avatar="{ src: m.avatar, alt: m.name }"
            size="xl"
          />
        </UPageGrid>
      </UPageSection>
    </UPageBody>
  </UContainer>
</template>