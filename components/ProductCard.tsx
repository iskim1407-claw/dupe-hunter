import Link from 'next/link'
import { Eye } from 'lucide-react'

interface Product {
  id: string
  category: string
  original: { name: string; brand: string; price: number; image: string }
  dupe: { name: string; brand: string; price: number; image: string }
  similarity: number
  qualityScore: number
  views: number
}

export default function ProductCard({ product }: { product: Product }) {
  const saved = product.original.price - product.dupe.price
  const savedPercent = Math.round((saved / product.original.price) * 100)

  return (
    <Link href={`/product/${product.id}`} className="glass-card p-5 block group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium bg-rose-500/10 text-rose-500 px-2.5 py-1 rounded-full">
          {savedPercent}% 절약
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-400">
          <Eye size={12} /> {product.views.toLocaleString()}
        </span>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="text-center flex-1">
          <div className="text-3xl mb-1">{product.original.image}</div>
          <p className="text-xs text-gray-500 truncate">{product.original.brand}</p>
          <p className="text-sm font-semibold truncate">{product.original.name}</p>
          <p className="text-sm text-gray-500 line-through">{product.original.price.toLocaleString()}원</p>
        </div>
        <div className="text-rose-500 font-bold text-lg">→</div>
        <div className="text-center flex-1">
          <div className="text-3xl mb-1">{product.dupe.image}</div>
          <p className="text-xs text-gray-500 truncate">{product.dupe.brand}</p>
          <p className="text-sm font-semibold truncate">{product.dupe.name}</p>
          <p className="text-sm font-bold text-rose-500">{product.dupe.price.toLocaleString()}원</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
          <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: `${product.similarity}%` }} />
        </div>
        <span className="text-xs font-medium text-gray-500">유사도 {product.similarity}%</span>
      </div>
    </Link>
  )
}
