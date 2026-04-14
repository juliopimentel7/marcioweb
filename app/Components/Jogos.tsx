import Link from 'next/link'

interface Jogo {
  Id: number
  Home: string
  Away: string
  League: string
  Time: string
  Date: string
  [key: string]: unknown
}

interface Props {
  info: Jogo[]
  fonte: string
  data: string
}

export default function Jogos({ info, fonte, data }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      {info.map((i) => (
        <div
          key={i.Id}
          className="flex flex-col gap-3 bg-white border border-gray-200 rounded-2xl shadow-sm p-4 hover:shadow-md transition-shadow"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-green-700 bg-green-50 rounded-full px-3 py-1 self-start">
            {i.League}
          </span>

          <div className="flex items-center justify-between gap-2 text-sm font-bold text-gray-800">
            <span className="flex-1 text-right">{i.Home}</span>
            <span className="text-gray-400 font-normal">vs</span>
            <span className="flex-1 text-left">{i.Away}</span>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{i.Date}</span>
            <span>{i.Time.slice(0, 5)}</span>
          </div>

          <Link
            href={`/jogo/${i.Id}?fonte=${fonte}&data=${data}`}
            className="mt-auto w-full text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl py-2 transition-colors text-center"
          >
            Ver Odds
          </Link>
        </div>
      ))}
    </div>
  )
}
