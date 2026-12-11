import { defineCollection, defineConfig, fields } from 'v0-cms/config'
import { z } from 'zod'

export default defineConfig({
  collections: {
    pages: defineCollection({
      label: 'Website pages',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string(),
        eyebrow: z.string(),
        headline: z.string(),
        heroLine: z.string(),
        heroDescription: fields.textarea(),
        bio: fields.textarea(),
        offerings: z.array(z.object({ id: z.string(), title: z.string(), subtitle: z.string(), description: fields.textarea(), button: z.string() })),
        outcomes: z.array(z.string()),
        testimonials: z.array(z.string()),
      }),
    }),
  },
})
