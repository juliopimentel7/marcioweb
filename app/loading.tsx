export default function Loading() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar skeleton */}
      <aside className="hidden lg:flex flex-col gap-6 w-56 shrink-0 p-4 bg-white border-r border-gray-200 min-h-screen">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="h-3 w-20 bg-gray-200 rounded animate-pulse mb-1" />
            {[...Array(i === 0 ? 3 : i === 1 ? 7 : 1)].map((_, j) => (
              <div key={j} className="h-9 w-full bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ))}
      </aside>

      {/* Main skeleton */}
      <main className="flex-1">
        <header className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 bg-white flex items-center gap-3">
          <div className="lg:hidden h-8 w-8 bg-gray-100 rounded-lg animate-pulse shrink-0" />
          <div>
            <div className="h-5 w-32 bg-gray-200 rounded animate-pulse mb-2" />
            <div className="h-3 w-48 bg-gray-100 rounded animate-pulse" />
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col gap-3 bg-white border border-gray-200 rounded-2xl p-4"
            >
              <div className="h-5 w-24 bg-gray-200 rounded-full animate-pulse" />
              <div className="flex items-center justify-between gap-2">
                <div className="h-4 flex-1 bg-gray-100 rounded animate-pulse" />
                <div className="h-4 w-6 bg-gray-100 rounded animate-pulse" />
                <div className="h-4 flex-1 bg-gray-100 rounded animate-pulse" />
              </div>
              <div className="flex justify-between">
                <div className="h-3 w-20 bg-gray-100 rounded animate-pulse" />
                <div className="h-3 w-12 bg-gray-100 rounded animate-pulse" />
              </div>
              <div className="h-9 w-full bg-gray-200 rounded-xl animate-pulse mt-auto" />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
