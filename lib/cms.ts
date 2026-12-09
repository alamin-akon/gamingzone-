import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export async function getProducts() {
  const entries = await cms.getEntries('products')
  return entries.map((entry) => ({ id: entry.slug, ...entry.data }))
}

export type Product = Awaited<ReturnType<typeof getProducts>>[number]
