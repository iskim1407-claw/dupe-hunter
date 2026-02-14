'use client'
import { useState } from 'react'
import { products } from '@/lib/data'
import { Calculator, PiggyBank } from 'lucide-react'

export default function CalculatorPage() {
  const [selected, setSelected] = useState<string[]>([])

  const toggleProduct = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const totalOriginal = selected.reduce((sum, id) => {
    const p = products.find(x => x.id === id)
    return sum + (p?.original.price || 0)
  }, 0)

  const totalDupe = selected.reduce((sum, id) => {
    const p = products.find(x => x.id === id)
    return sum + (p?.dupe.price || 0)
  }, 0)

  const totalSaved = totalOriginal - totalDupe

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="text-center py-6">
        <Calculator size={48} className="mx-auto text-rose-500 mb-3" />
        <h1 className="text-3xl font-bold">절약 금액 시뮬레이터</h1>
        <p className="text-gray-500 mt-2">듀프로 바꾸면 얼마나 절약할 수 있을까?</p>
      </div>

      {/* Result */}
      <div className="glass-card p-6 text-center sticky top-20 z-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <PiggyBank size={24} className="text-rose-500" />
          <span className="text-sm text-gray-500">{selected.length}개 선택</span>
        </div>
        <p className="text-4xl font-black text-rose-500">{totalSaved.toLocaleString()}원</p>
        <p className="text-sm text-gray-500 mt-1">절약 가능!</p>
        <div className="flex justify-center gap-6 mt-3 text-sm">
          <span className="text-gray-500">원본 합계: <span className="line-through">{totalOriginal.toLocaleString()}원</span></span>
          <span className="text-rose-500 font-semibold">듀프 합계: {totalDupe.toLocaleString()}원</span>
        </div>
      </div>

      {/* Product list */}
      <div className="space-y-2">
        {products.map(p => {
          const isSelected = selected.includes(p.id)
          const saved = p.original.price - p.dupe.price
          return (
            <button key={p.id} onClick={() => toggleProduct(p.id)}
              className={`w-full text-left glass-card p-4 flex items-center gap-4 transition-all ${isSelected ? 'ring-2 ring-rose-500' : ''}`}>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-rose-500 bg-rose-500' : 'border-gray-300'}`}>
                {isSelected && <span className="text-white text-xs">✓</span>}
              </div>
              <div className="text-2xl">{p.original.image}</div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{p.original.name} → {p.dupe.name}</p>
                <p className="text-xs text-gray-500">{p.original.brand} → {p.dupe.brand}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-rose-500">-{saved.toLocaleString()}원</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
