import { getTopProducts } from '@/lib/data'
import ProductCard from '@/components/ProductCard'
import AdSlot from '@/components/AdSlot'
import { Trophy } from 'lucide-react'

export default function WeeklyPage() {
  const top = getTopProducts(20)

  return (
    <div className="space-y-6">
      <div className="text-center py-6">
        <Trophy size={48} className="mx-auto text-yellow-500 mb-3" />
        <h1 className="text-3xl font-bold">주간 인기 듀프 랭킹</h1>
        <p className="text-gray-500 mt-2">이번 주 가장 많이 본 듀프 TOP {top.length}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {top.map((p, i) => (
          <div key={p.id} className="relative">
            {i < 3 && (
              <div className="absolute -top-2 -left-2 z-10 w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center text-sm font-bold shadow-lg">
                {i + 1}
              </div>
            )}
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <AdSlot />
    </div>
  )
}
