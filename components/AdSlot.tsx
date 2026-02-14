export default function AdSlot({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-gray-100 dark:bg-gray-900 rounded-xl flex items-center justify-center text-xs text-gray-400 h-24 ${className}`}>
      AD SPACE
    </div>
  )
}
