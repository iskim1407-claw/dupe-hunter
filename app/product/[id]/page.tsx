import { getProduct, products, getCategory } from '@/lib/data'
import AdSlot from '@/components/AdSlot'
import Link from 'next/link'
import { ArrowLeft, TrendingUp, Star, Eye } from 'lucide-react'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return products.map(p => ({ id: p.id }))
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id)
  if (!product) notFound()

  const saved = product.original.price - product.dupe.price
  const savedPercent = Math.round((saved / product.original.price) * 100)
  const category = getCategory(product.category)

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Link href={category ? `/category/${category.slug}` : '/'} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-rose-500">
        <ArrowLeft size={14} /> {category?.name || '홈'}으로
      </Link>

      {/* Comparison */}
      <div className="glass-card p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Original */}
          <div className="text-center">
            <div className="text-6xl mb-3">{product.original.image}</div>
            <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full">원본</span>
            <h2 className="text-lg font-bold mt-2">{product.original.name}</h2>
            <p className="text-sm text-gray-500">{product.original.brand}</p>
            <p className="text-xl font-bold mt-2 text-gray-500 line-through">{product.original.price.toLocaleString()}원</p>
          </div>

          {/* VS */}
          <div className="text-center">
            <div className="text-4xl font-black text-rose-500 mb-2">VS</div>
            <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl p-3">
              <p className="text-2xl font-bold">{saved.toLocaleString()}원</p>
              <p className="text-sm">절약 ({savedPercent}%)</p>
            </div>
          </div>

          {/* Dupe */}
          <div className="text-center">
            <div className="text-6xl mb-3">{product.dupe.image}</div>
            <span className="text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full">듀프 추천</span>
            <h2 className="text-lg font-bold mt-2">{product.dupe.name}</h2>
            <p className="text-sm text-gray-500">{product.dupe.brand}</p>
            <p className="text-xl font-bold mt-2 text-rose-500">{product.dupe.price.toLocaleString()}원</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-4 text-center">
          <TrendingUp size={20} className="mx-auto text-rose-500 mb-1" />
          <p className="text-2xl font-bold">{product.similarity}%</p>
          <p className="text-xs text-gray-500">유사도</p>
        </div>
        <div className="glass-card p-4 text-center">
          <Star size={20} className="mx-auto text-yellow-500 mb-1" />
          <p className="text-2xl font-bold">{product.qualityScore}</p>
          <p className="text-xs text-gray-500">품질 점수</p>
        </div>
        <div className="glass-card p-4 text-center">
          <Eye size={20} className="mx-auto text-blue-500 mb-1" />
          <p className="text-2xl font-bold">{product.views.toLocaleString()}</p>
          <p className="text-xs text-gray-500">조회수</p>
        </div>
      </div>

      {/* Description */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-lg mb-3">상세 비교</h3>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{product.description}</p>
      </div>

      {/* Price comparison bar */}
      <div className="glass-card p-6">
        <h3 className="font-bold text-lg mb-4">가격 비교</h3>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>{product.original.brand}</span>
              <span>{product.original.price.toLocaleString()}원</span>
            </div>
            <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div className="bg-gray-400 h-3 rounded-full" style={{ width: '100%' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-rose-500 font-semibold">{product.dupe.brand}</span>
              <span className="text-rose-500 font-semibold">{product.dupe.price.toLocaleString()}원</span>
            </div>
            <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3">
              <div className="bg-rose-500 h-3 rounded-full" style={{ width: `${Math.round((product.dupe.price / product.original.price) * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>

      <AdSlot />
    </div>
  )
}
