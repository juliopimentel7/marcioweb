import Link from 'next/link'
import { ConsumoAPI } from '../../lib/api/futpythontrader'

const CAMPOS_EXCLUIDOS = new Set(['Id', 'Home', 'Away', 'League', 'Season', 'Round', 'Date', 'Time'])

export default async function JogoPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | undefined }>
}) {
  const { id } = await params
  const { fonte = 'footystats', data = new Date().toISOString().split('T')[0] } =
    await searchParams

  let jogo: Record<string, unknown> | null = null
  let erro: string | null = null

  try {
    const DATA = await ConsumoAPI(`dados/jogos-do-dia/${fonte}/${data}`)
    const lista: Record<string, unknown>[] = DATA.dados ?? []
    jogo = lista.find((j) => String(j.Id) === id) ?? null
  } catch {
    erro = 'Não foi possível carregar os dados do jogo.'
  }

  if (erro) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-500 text-sm">{erro}</p>
      </div>
    )
  }

  if (!jogo) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-sm">Jogo não encontrado.</p>
      </div>
    )
  }

  const odds = Object.entries(jogo).filter(([key]) => !CAMPOS_EXCLUIDOS.has(key))

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 bg-white flex items-center gap-3">
        <Link
          href={`/?fonte=${fonte}&data=${data}`}
          className="text-sm text-gray-500 hover:text-gray-800 transition-colors shrink-0"
        >
          ← Voltar
        </Link>
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-gray-800 truncate">
            {String(jogo.Home)} vs {String(jogo.Away)}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5 truncate">
            {String(jogo.League)} · {String(jogo.Date)}
          </p>
        </div>
      </header>

      <main className="p-4 sm:p-6 max-w-4xl mx-auto">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">
          Odds
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {odds.map(([key, value]) => (
            <div
              key={key}
              className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col gap-1"
            >
              <span className="text-xs text-gray-400 truncate">{key}</span>
              <span className="text-sm font-semibold text-gray-800">
                {value === null || value === undefined ? '—' : String(value)}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
