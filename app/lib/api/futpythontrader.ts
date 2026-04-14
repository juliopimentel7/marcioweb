const API: string = "https://api.futpythontrader.com/api/";
const TOKEN: string = "6dbf5dc2c6d9ff8883a370fc16381d4c4a001f3a";
const HEADERS: Record<string, string> = { Authorization: `Token ${TOKEN}` };

export enum Fonte {
  bet365 = "bet365",
  betFair = "betfair",
  FootyStats = "footystats",
}
export enum Ligas {
  BRAZIL = "BRAZIL 1",
  ENGLAND = "ENGLAND 1",
  FRANCE = "FRANCE 1",
  GERMANY = "GERMANY 1",
  ITALY = "ITALY 1",
  PORTUGAL = "PORTUGAL 1",
  SPAIN = "SPAIN 1",
}

export async function ConsumoAPI(
  endpoint: string,
  params?: Record<string, string>,
) {
  try {
    const url = new URL(API + endpoint);
    if (params) {
      Object.entries(params).forEach(([key, value]) =>
        url.searchParams.append(key, value),
      );
    }

    const response = await fetch(url.toString(), { headers: HEADERS });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Erro ao consumir API:", error);
    throw error;
  }
}
