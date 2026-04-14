'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { useSidebar } from './AppShell'

const FONTES = [
  { label: 'FootyStats', value: 'footystats' },
  { label: 'BetFair', value: 'betfair' },
  { label: 'Bet365', value: 'bet365' },
]

export default function Sidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { close } = useSidebar()

  const fonteAtual = searchParams.get('fonte') ?? 'footystats'
  const dataAtual = searchParams.get('data') ?? new Date().toISOString().split('T')[0]

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set(key, value)
    router.replace(`${pathname}?${params.toString()}`)
    close()
  }

  return (
    <aside className="flex flex-col gap-6 w-56 shrink-0 p-4 bg-white border-r border-gray-200 min-h-screen overflow-y-auto">
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
          Fonte
        </h2>
        <div className="flex flex-col gap-2">
          {FONTES.map((f) => (
            <button
              key={f.value}
              onClick={() => setParam('fonte', f.value)}
              className={`text-sm font-medium text-left px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                fonteAtual === f.value
                  ? 'bg-green-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
          Data
        </h2>
        <input
          type="date"
          value={dataAtual}
          onChange={(e) => setParam('data', e.target.value)}
          className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
    </aside>
  )
}
