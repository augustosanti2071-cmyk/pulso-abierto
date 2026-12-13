export interface Crypto {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  image: string;
  market_cap: number;
  total_volume: number;
}

const COINGECKO_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana&order=market_cap_desc";

export function adaptCryptosResponse(raw: unknown): Crypto[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw
    .filter((item): item is Partial<Crypto> => typeof item === "object" && item !== null)
    .map((item) => ({
      id: String(item.id ?? ""),
      name: String(item.name ?? ""),
      symbol: String(item.symbol ?? ""),
      current_price: typeof item.current_price === "number" ? item.current_price : 0,
      price_change_percentage_24h:
        typeof item.price_change_percentage_24h === "number"
          ? item.price_change_percentage_24h
          : 0,
      image: String(item.image ?? ""),
      market_cap: typeof item.market_cap === "number" ? item.market_cap : 0,
      total_volume: typeof item.total_volume === "number" ? item.total_volume : 0,
    }))
    .filter((crypto) => crypto.id.length > 0 && crypto.name.length > 0);
}

export async function fetchCryptos(fetcher: typeof fetch = fetch): Promise<Crypto[]> {
  const response = await fetcher(COINGECKO_URL);

  if (!response.ok) {
    throw new Error(`Error en la solicitud: ${response.status} ${response.statusText}`);
  }

  const data: unknown = await response.json();
  return adaptCryptosResponse(data);
}