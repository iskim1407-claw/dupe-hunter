'use client'
import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'

export default function SubmitPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    category: 'beauty',
    originalName: '', originalBrand: '', originalPrice: '',
    dupeName: '', dupeBrand: '', dupePrice: '',
    similarity: '80', description: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const submissions = JSON.parse(localStorage.getItem('dupe-submissions') || '[]')
    submissions.push({ ...form, submittedAt: new Date().toISOString() })
    localStorage.setItem('dupe-submissions', JSON.stringify(submissions))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-20">
        <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2">제보 완료!</h2>
        <p className="text-gray-500">소중한 듀프 정보 감사합니다 🙏</p>
        <button onClick={() => { setSubmitted(false); setForm({ category: 'beauty', originalName: '', originalBrand: '', originalPrice: '', dupeName: '', dupeBrand: '', dupePrice: '', similarity: '80', description: '' }) }}
          className="btn-primary mt-6">다른 듀프 제보하기</button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center py-6">
        <Send size={48} className="mx-auto text-rose-500 mb-3" />
        <h1 className="text-3xl font-bold">듀프 제보하기</h1>
        <p className="text-gray-500 mt-2">좋은 듀프를 발견했다면 공유해주세요!</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold mb-1.5">카테고리</label>
          <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5">
            <option value="beauty">뷰티</option>
            <option value="fashion">패션</option>
            <option value="electronics">전자기기</option>
            <option value="furniture">가구/리빙</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-gray-500 mb-2">원본 제품</legend>
            <input required placeholder="제품명" value={form.originalName} onChange={e => setForm({...form, originalName: e.target.value})}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5" />
            <input required placeholder="브랜드" value={form.originalBrand} onChange={e => setForm({...form, originalBrand: e.target.value})}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5" />
            <input required type="number" placeholder="가격 (원)" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5" />
          </fieldset>
          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold text-rose-500 mb-2">듀프 제품</legend>
            <input required placeholder="제품명" value={form.dupeName} onChange={e => setForm({...form, dupeName: e.target.value})}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5" />
            <input required placeholder="브랜드" value={form.dupeBrand} onChange={e => setForm({...form, dupeBrand: e.target.value})}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5" />
            <input required type="number" placeholder="가격 (원)" value={form.dupePrice} onChange={e => setForm({...form, dupePrice: e.target.value})}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5" />
          </fieldset>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5">유사도 ({form.similarity}%)</label>
          <input type="range" min="50" max="100" value={form.similarity} onChange={e => setForm({...form, similarity: e.target.value})}
            className="w-full accent-rose-500" />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5">설명</label>
          <textarea rows={3} placeholder="어떤 점이 유사한지 알려주세요" value={form.description} onChange={e => setForm({...form, description: e.target.value})}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5" />
        </div>

        <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
          <Send size={16} /> 제보하기
        </button>
      </form>
    </div>
  )
}
