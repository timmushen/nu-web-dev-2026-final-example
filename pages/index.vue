<script setup>
useHead({
  title: 'Atlas Studio — Home',
  meta: [
    { name: 'description', content: 'Independent design & development studio.' }
  ]
})

const services = [
  {
    title: 'Brand & Identity',
    description: 'Logo systems, type pairings, and visual languages that scale.',
    icon: 'i-lucide-palette'
  },
  {
    title: 'Web Design',
    description: 'Marketing sites and product UIs built for clarity and speed.',
    icon: 'i-lucide-layout-dashboard'
  },
  {
    title: 'Development',
    description: 'Production Nuxt and Vue applications with thoughtful architecture.',
    icon: 'i-lucide-code'
  }
]

const ctas = [
  {
    title: 'See our work',
    description: 'Selected case studies and ongoing experiments.',
    icon: 'i-lucide-images',
    to: '/portfolio',
    linkLabel: 'Browse portfolio'
  },
  {
    title: 'Start a project',
    description: 'Have something in mind? Tell us about it.',
    icon: 'i-lucide-message-circle',
    to: '/contact',
    linkLabel: 'Get in touch'
  }
]
</script>

<template>
  <UContainer class="py-12 space-y-16">
    <UPageHero
      headline="New · Spring 2026"
      title="Designing thoughtful products on the modern web."
      description="Atlas Studio is a small, independent practice working at the intersection of design and engineering."
    >
      <template #links>
        <UButton to="/portfolio" size="lg" icon="i-lucide-arrow-right" trailing>
          See our work
        </UButton>
        <UButton to="/about" size="lg" color="neutral" variant="subtle">
          About the studio
        </UButton>
      </template>
    </UPageHero>

    <UPageSection title="What we do" description="A small surface area, done well.">
      <UPageGrid>
        <UPageCard
          v-for="s in services"
          :key="s.title"
          :title="s.title"
          :description="s.description"
          :icon="s.icon"
          variant="subtle"
        />
      </UPageGrid>
    </UPageSection>

    <UPageSection title="Where to next?">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <UPageCTA
          v-for="c in ctas"
          :key="c.title"
          :title="c.title"
          :description="c.description"
          :icon="c.icon"
          variant="subtle"
        >
          <template #links>
            <UButton :to="c.to" icon="i-lucide-arrow-right" trailing>
              {{ c.linkLabel }}
            </UButton>
          </template>
        </UPageCTA>
      </div>
    </UPageSection>
  </UContainer>
</template>