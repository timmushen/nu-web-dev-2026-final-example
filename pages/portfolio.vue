<script setup>
useHead({
  title: 'Portfolio — Atlas Studio',
  meta: [
    { name: 'description', content: 'Selected work from Atlas Studio.' }
  ]
})

const projects = [
  {
    id: 1,
    title: 'Northwind onboarding',
    client: 'Northwind',
    year: '2025',
    tag: 'Product UI',
    description: 'A reworked first-run experience cut activation drop-off by 38%.',
    bg: 'from-brand-500 to-brand-700',
    icon: 'i-lucide-rocket'
  },
  {
    id: 2,
    title: 'Loft & Co. brand',
    client: 'Loft & Co.',
    year: '2025',
    tag: 'Identity',
    description: 'A grounded, warm identity system for a boutique architecture practice.',
    bg: 'from-amber-500 to-orange-600',
    icon: 'i-lucide-palette'
  },
  {
    id: 3,
    title: 'Cardinal docs',
    client: 'Cardinal',
    year: '2024',
    tag: 'Marketing site',
    description: 'A Nuxt + MDC documentation site that loads in under 100ms.',
    bg: 'from-sky-500 to-indigo-700',
    icon: 'i-lucide-book-open'
  },
  {
    id: 4,
    title: 'Bramble dashboard',
    client: 'Bramble',
    year: '2024',
    tag: 'Product UI',
    description: 'A data-dense ops dashboard that stays calm at scale.',
    bg: 'from-violet-500 to-fuchsia-700',
    icon: 'i-lucide-layout-dashboard'
  }
]

const photos = [
  { id: 1, src: 'https://picsum.photos/seed/office1/800/600', alt: 'Modern office workspace', caption: 'Studio workspace — Portland' },
  { id: 2, src: 'https://picsum.photos/seed/team1/800/600', alt: 'Team collaborating', caption: 'Design sprint — team session' },
  { id: 3, src: 'https://picsum.photos/seed/sketch1/800/600', alt: 'Design sketches', caption: 'Brand exploration — early sketches' },
  { id: 4, src: 'https://picsum.photos/seed/laptop1/800/600', alt: 'Laptop with design mockup', caption: 'Product UI — live review' },
  { id: 5, src: 'https://picsum.photos/seed/colors1/800/600', alt: 'Color palette swatches', caption: 'Brand system — color tokens' }
]
</script>

<template>
  <UContainer class="py-12 space-y-16">
    <UPageHeader
      headline="Portfolio"
      title="Work we are proud of."
      description="A selection of case studies and ongoing experiments."
    />

    <UPageSection title="Featured projects" description="Swipe to explore.">
      <UCarousel
        :items="projects"
        arrows
        dots
        loop
        class="w-full"
      >
        <template #default="{ item }">
          <div
            class="mx-2 flex flex-col justify-end rounded-2xl bg-gradient-to-br p-6 text-white shadow-lg"
            :class="item.bg"
            style="height: 320px"
          >
            <p class="text-sm uppercase tracking-wide opacity-80">
              {{ item.tag }} · {{ item.year }}
            </p>
            <p class="mt-2 font-semibold text-xl">{{ item.title }}</p>
            <p class="mt-1 text-sm opacity-90">{{ item.client }}</p>
            <p class="mt-3 text-sm opacity-80">{{ item.description }}</p>
          </div>
        </template>
      </UCarousel>
    </UPageSection>

    <UPageSection title="Photo gallery" description="A photo carousel using real images.">
      <UCarousel
        :items="photos"
        arrows
        dots
        loop
        class="w-full"
      >
        <template #default="{ item }">
          <figure>
            <img
              :src="item.src"
              :alt="item.alt"
              class="mx-auto rounded-xl object-cover"
              style="height: 360px; width: 100%"
            />
            <figcaption class="mt-3 text-center text-sm text-(--ui-text-muted)">
              {{ item.caption }}
            </figcaption>
          </figure>
        </template>
      </UCarousel>
    </UPageSection>

    <UPageSection title="All projects">
      <UPageGrid>
        <UPageCard
          v-for="p in projects"
          :key="p.id"
          :title="p.title"
          :description="p.description"
          :icon="p.icon"
          variant="subtle"
        >
          <template #footer>
            <UBadge :label="p.tag" color="primary" variant="soft" />
          </template>
        </UPageCard>
      </UPageGrid>
    </UPageSection>
  </UContainer>
</template>