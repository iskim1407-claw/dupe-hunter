import Link from 'next/link'
import { categories, getTopProducts } from '@/lib/data'
import ProductCard from '@/components/ProductCard'
import AdSlot from '@/components/AdSlot'
import { TrendingUp, ArrowRight } from 'lucide-react'

export default function Home() {
  const topProducts = getTopProducts(8)

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          명품 듀프, <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">스마트하게</span> 찾기
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
          비싼 가격 대신 똑같은 만족감. {topProducts.length > 0 && `${40}개 이상의`} 검증된 듀프를 비교해보세요.
        </p>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">카테고리</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map(cat => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}
              className="glass-card p-5 text-center group">
              <div className="text-4xl mb-2">{cat.icon}</div>
              <h3 className="font-semibold">{cat.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <AdSlot />

      {/* Top Dupes */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp size={20} className="text-rose-500" /> 인기 듀프
          </h2>
          <Link href="/weekly" className="text-sm text-rose-500 hover:underline flex items-center gap-1">
            전체보기 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <AdSlot />
    </div>
  )
}
