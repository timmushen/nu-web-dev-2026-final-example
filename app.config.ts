// Custom theme — Nuxt UI v4 uses @theme block to register Tailwind tokens
export default defineAppConfig({
  ui: {
    // Primary brand color (custom palette defined in assets/css/main.css)
    colors: {
      primary: 'brand'
    }
  },

  // Site-wide content used by header/footer
  site: {
    name: 'Atlas Studio',
    tagline: 'Independent design & development.',
    email: 'hello@atlas.studio'
  }
})