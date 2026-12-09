import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      body: false,
      schema: z.object({
        name: z.string(), category: z.enum(['GPUs', 'PCs', 'Peripherals', 'Monitors']),
        price: z.number(), rating: z.number(), reviews: z.number(), blurb: z.string(), image: fields.image(),
      }),
      titleField: 'name',
    }),
  },
})
