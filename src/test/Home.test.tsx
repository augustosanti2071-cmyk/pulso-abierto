import "@testing-library/jest-dom/vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/Home";
import * as cryptoService from "../service/cryptoService";
import { useFavoritesStore } from "../store/useFavoriteStore";

const sampleCryptos: cryptoService.Crypto[] = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "btc",
    current_price: 90000,
    price_change_percentage_24h: 3.2,
    image: "https://example.com/btc.png",
    market_cap: 1700000000000,
    total_volume: 45000000000,
  },
];

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
}

describe("Home - Pulso Abierto", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    useFavoritesStore.setState({ favoriteIds: [] });
  });

  it("muestra estado de carga y luego el resultado exitoso", async () => {
    vi.spyOn(cryptoService, "fetchCryptos").mockResolvedValueOnce(sampleCryptos);

    renderHome();

    expect(screen.getByText(/cargando cotizaciones/i)).toBeInTheDocument();
    expect(await screen.findByText(/bitcoin \(btc\)/i)).toBeInTheDocument();
    expect(screen.getByText(/resultados visibles: 1/i)).toBeInTheDocument();
  });

  it("muestra el mensaje de ausencia de datos cuando la API devuelve lista vacía", async () => {
    vi.spyOn(cryptoService, "fetchCryptos").mockResolvedValueOnce([]);

    renderHome();

    expect(
      await screen.findByText(/no hay datos de criptomonedas disponibles/i)
    ).toBeInTheDocument();
  });

  it("permite marcar y desmarcar una criptomoneda como favorita", async () => {
    const user = userEvent.setup();
    vi.spyOn(cryptoService, "fetchCryptos").mockResolvedValueOnce(sampleCryptos);

    renderHome();

    const favButton = await screen.findByRole("button", {
      name: /marcar bitcoin como favorito/i,
    });
    expect(favButton).toHaveAttribute("aria-pressed", "false");

    await user.click(favButton);

    expect(
      screen.getByRole("button", { name: /quitar bitcoin de favoritos/i })
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/favoritos guardados: 1/i)).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /quitar bitcoin de favoritos/i })
    );

    expect(
      screen.getByRole("button", { name: /marcar bitcoin como favorito/i })
    ).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByText(/favoritos guardados: 0/i)).toBeInTheDocument();
  });

  it("muestra error y permite reintentar hasta recuperar los datos", async () => {
    const user = userEvent.setup();
    vi.spyOn(cryptoService, "fetchCryptos")
      .mockRejectedValueOnce(new Error("Fallo de red"))
      .mockResolvedValueOnce(sampleCryptos);

    renderHome();

    expect(
      await screen.findByText(/ocurrió un problema al cargar los datos/i)
    ).toBeInTheDocument();

    const retryButton = screen.getByRole("button", { name: /reintentar/i });
    await user.click(retryButton);

    expect(await screen.findByText(/bitcoin \(btc\)/i)).toBeInTheDocument();
  });
});