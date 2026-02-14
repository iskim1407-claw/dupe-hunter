export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 py-8 mt-12">
      <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
        <p>© 2026 DupeHunter. 명품 듀프를 찾는 가장 쉬운 방법.</p>
        <p className="mt-1">모든 가격과 정보는 참고용이며, 실제와 다를 수 있습니다.</p>
        {/* AdSense slot */}
        <div className="mt-4 h-20 bg-gray-100 dark:bg-gray-900 rounded-xl flex items-center justify-center text-xs text-gray-400">
          AD SPACE
        </div>
      </div>
    </footer>
  )
}
