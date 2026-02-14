import productsData from '@/data/products.json'
import categoriesData from '@/data/categories.json'

export interface Product {
  id: string
  category: string
  original: { name: string; brand: string; price: number; image: string }
  dupe: { name: string; brand: string; price: number; image: string }
  similarity: number
  qualityScore: number
  views: number
  description: string
}

export interface Category {
  slug: string
  name: string
  icon: string
  description: string
}

export const products: Product[] = productsData as Product[]
export const categories: Category[] = categoriesData as Category[]

export function getProduct(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter(p => p.category === slug)
}

export function getTopProducts(n: number = 10): Product[] {
  return [...products].sort((a, b) => b.views - a.views).slice(0, n)
}

export function getCategory(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug)
}
