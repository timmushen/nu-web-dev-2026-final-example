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
  {
    name: 'Avery Lin',
    role: 'Design lead',
    bio: '10 years crafting identities and interfaces for startups and scale-ups.',
    avatar: 'https://i.pravatar.cc/120?img=15',
    social: { twitter: '#', github: '#' }
  },
  {
    name: 'Marco Reyes',
    role: 'Engineering lead',
    bio: 'Full-stack engineer obsessed with performance, accessibility, and clean architecture.',
    avatar: 'https://i.pravatar.cc/120?img=33',
    social: { github: '#', linkedin: '#' }
  },
  {
    name: 'Hana Okafor',
    role: 'Brand & writing',
    bio: 'Brand strategist and copywriter who makes complicated things feel simple.',
    avatar: 'https://i.pravatar.cc/120?img=47',
    social: { twitter: '#', linkedin: '#' }
  }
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
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <UCard v-for="m in team" :key="m.name" class="text-center">
            <UAvatar :src="m.avatar" :alt="m.name" size="2xl" class="mx-auto" />
            <h3 class="mt-4 font-semibold text-lg">{{ m.name }}</h3>
            <p class="mt-1 text-sm text-(--ui-text-muted)">{{ m.role }}</p>
            <p class="mt-2 text-sm text-(--ui-text-muted)">{{ m.bio }}</p>
            <div class="mt-4 flex justify-center gap-3">
              <UButton
                v-if="m.social.twitter"
                :to="m.social.twitter"
                icon="i-simple-icons-x"
                variant="ghost"
                size="sm"
                aria-label="Twitter"
              />
              <UButton
                v-if="m.social.github"
                :to="m.social.github"
                icon="i-simple-icons-github"
                variant="ghost"
                size="sm"
                aria-label="GitHub"
              />
              <UButton
                v-if="m.social.linkedin"
                :to="m.social.linkedin"
                icon="i-simple-icons-linkedin"
                variant="ghost"
                size="sm"
                aria-label="LinkedIn"
              />
            </div>
          </UCard>
        </div>
      </UPageSection>
    </UPageBody>
  </UContainer>
</template>