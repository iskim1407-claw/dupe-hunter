import { getProductsByCategory, getCategory, categories } from '@/lib/data'
import ProductCard from '@/components/ProductCard'
import AdSlot from '@/components/AdSlot'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return categories.map(c => ({ slug: c.slug }))
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategory(params.slug)
  if (!category) notFound()
  const products = getProductsByCategory(params.slug)

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-rose-500">
        <ArrowLeft size={14} /> 홈으로
      </Link>

      <div className="text-center py-6">
        <div className="text-5xl mb-3">{category.icon}</div>
        <h1 className="text-3xl font-bold">{category.name}</h1>
        <p className="text-gray-500 mt-2">{category.description}</p>
        <p className="text-sm text-gray-400 mt-1">{products.length}개의 듀프</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <AdSlot />
    </div>
  )
}
