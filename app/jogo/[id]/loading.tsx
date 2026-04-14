export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="px-6 py-5 border-b border-gray-200 bg-white flex items-center gap-4">
        <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
        <div>
          <div className="h-5 w-48 bg-gray-200 rounded animate-pulse mb-2" />
          <div className="h-3 w-40 bg-gray-100 rounded animate-pulse" />
        </div>
      </header>

      <main className="p-6 max-w-4xl mx-auto">
        <div className="h-3 w-36 bg-gray-200 rounded animate-pulse mb-4" />
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 border-b border-gray-100 px-4 py-3 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-3 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={`grid grid-cols-4 px-4 py-3 gap-4 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
            >
              <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
              {[...Array(3)].map((_, j) => (
                <div key={j} className="h-4 w-12 bg-gray-100 rounded animate-pulse mx-auto" />
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
