import { Suspense } from "react";
import Jogos from "./Components/Jogos";
import Sidebar from "./Components/Sidebar";
import AppShell, { HamburgerButton } from "./Components/AppShell";
import { ConsumoAPI } from "./lib/api/futpythontrader";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { fonte = "footystats", data = new Date().toISOString().split("T")[0] } =
    await searchParams;

  let info = [];
  let erro: string | null = null;

  try {
    const DATA = await ConsumoAPI(`dados/jogos-do-dia/${fonte}/${data}`);
    info = DATA.dados ?? [];
    console.log(info)
  } catch {
    erro = `Não foi possível carregar os jogos para "${fonte}". Verifique se esta fonte está disponível.`;
  }

  return (
    <AppShell
      sidebar={
        <Suspense fallback={null}>
          <Sidebar />
        </Suspense>
      }
    >
      <header className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 bg-white flex items-center">
        <HamburgerButton />
        <div>
          <h1 className="text-lg font-bold text-gray-800">Jogos do Dia</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {fonte} · {data}
          </p>
        </div>
      </header>

      {erro ? (
        <div className="p-6 text-red-500 text-sm">{erro}</div>
      ) : info.length === 0 ? (
        <div className="p-6 text-gray-500 text-sm">Nenhum jogo encontrado.</div>
      ) : (
        <Jogos info={info} fonte={String(fonte)} data={String(data)} />
      )}
    </AppShell>
  );
}
