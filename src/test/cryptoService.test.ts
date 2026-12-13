import { describe, expect, it, vi } from "vitest";
import { fetchCryptos } from "../service/cryptoService";

describe("cryptoService - fetchCryptos", () => {
  it("devuelve los datos adaptados cuando la respuesta HTTP es exitosa", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: "OK",
      json: async () => [
        {
          id: "bitcoin",
          name: "Bitcoin",
          symbol: "btc",
          current_price: 90000,
          price_change_percentage_24h: 2.5,
          image: "https://example.com/btc.png",
          market_cap: 1700000000000,
          total_volume: 45000000000,
        },
      ],
    } as Response);

    const result = await fetchCryptos(mockFetch);

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(result).toEqual([
      {
        id: "bitcoin",
        name: "Bitcoin",
        symbol: "btc",
        current_price: 90000,
        price_change_percentage_24h: 2.5,
        image: "https://example.com/btc.png",
        market_cap: 1700000000000,
        total_volume: 45000000000,
      },
    ]);
  });

  it("lanza un error cuando response.ok es false", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
      json: async () => ({}),
    } as Response);

    await expect(fetchCryptos(mockFetch)).rejects.toThrow(
      /Error en la solicitud: 500/i
    );
  });
});