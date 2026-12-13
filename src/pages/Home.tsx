import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { fetchCryptos, type Crypto } from "../service/cryptoService";
import {
  useFavoritesStore,
  selectFavoriteIds,
  selectFavoritesCount,
  selectToggleFavorite,
  type CryptoId,
} from "../store/useFavoriteStore";

const searchSchema = z.object({
  query: z
    .string()
    .trim()
    .refine((val) => val.length === 0 || val.length >= 2, {
      message: "El término de búsqueda debe tener al menos 2 caracteres.",
    }),
  filterType: z.enum(["all", "positive", "negative"], {
    message: "Selecciona una opción de filtro válida.",
  }),
});

type RequestStatus = "loading" | "success" | "empty" | "error";

const SUPPORTED_IDS: CryptoId[] = ["bitcoin", "ethereum", "solana"];

function isCryptoId(id: string): id is CryptoId {
  return SUPPORTED_IDS.includes(id as CryptoId);
}

export default function Home() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [status, setStatus] = useState<RequestStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [query, setQuery] = useState<string>("");
  const [filterType, setFilterType] = useState<"all" | "positive" | "negative">("all");
  const [formError, setFormError] = useState<string>("");

  const requestCounterRef = useRef<number>(0);

  const favoriteIds = useFavoritesStore(selectFavoriteIds);
  const favoritesCount = useFavoritesStore(selectFavoritesCount);
  const toggleFavorite = useFavoritesStore(selectToggleFavorite);

  const loadCryptos = useCallback(async () => {
    const currentRequestId = ++requestCounterRef.current;
    setStatus("loading");
    setErrorMessage("");

    try {
      const data = await fetchCryptos();
      if (currentRequestId !== requestCounterRef.current) {
        return;
      }
      setCryptos(data);
      setStatus(data.length === 0 ? "empty" : "success");
    } catch (err) {
      if (currentRequestId !== requestCounterRef.current) {
        return;
      }
      const message =
        err instanceof Error ? err.message : "No se pudieron obtener los datos de mercado.";
      setErrorMessage(message);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void loadCryptos();
  }, [loadCryptos]);

  const handleFilterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = searchSchema.safeParse({ query, filterType });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Datos de filtro inválidos.");
      return;
    }
    setFormError("");
  };

  const filteredCryptos = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return cryptos.filter((item) => {
      const matchesText =
        normalized.length === 0 ||
        item.name.toLowerCase().includes(normalized) ||
        item.symbol.toLowerCase().includes(normalized);

      const matchesVariation =
        filterType === "all" ||
        (filterType === "positive" && item.price_change_percentage_24h >= 0) ||
        (filterType === "negative" && item.price_change_percentage_24h < 0);

      return matchesText && matchesVariation;
    });
  }, [cryptos, query, filterType]);

  return (
    <main>
      <header>
        <h1>Pulso Abierto</h1>
        <p>Favoritos guardados: {favoritesCount}</p>
      </header>

      <form onSubmit={handleFilterSubmit} aria-label="Filtrar criptomonedas">
        <label htmlFor="crypto-search">Buscar criptomoneda</label>
        <input
          id="crypto-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej. Bitcoin, BTC..."
        />

        <label htmlFor="variation-filter">Variación 24h</label>
        <select
          id="variation-filter"
          value={filterType}
          onChange={(e) =>
            setFilterType(e.target.value as "all" | "positive" | "negative")
          }
        >
          <option value="all">Todas</option>
          <option value="positive">Positiva</option>
          <option value="negative">Negativa</option>
        </select>

        <button type="submit">Aplicar</button>
        {formError && <p role="alert">{formError}</p>}
      </form>

      {status === "loading" && <p>Cargando cotizaciones...</p>}

      {status === "error" && (
        <section role="alert">
          <p>Ocurrió un problema al cargar los datos: {errorMessage}</p>
          <button type="button" onClick={() => void loadCryptos()}>
            Reintentar
          </button>
        </section>
      )}

      {status === "empty" && (
        <p>No hay datos de criptomonedas disponibles en este momento.</p>
      )}

      {status === "success" && (
        <>
          <p>Resultados visibles: {filteredCryptos.length}</p>

          {filteredCryptos.length === 0 ? (
            <p>No se encontraron criptomonedas con el filtro seleccionado.</p>
          ) : (
            <ul>
              {filteredCryptos.map((crypto) => {
                const isFav = favoriteIds.includes(crypto.id as CryptoId);

                return (
                  <li key={crypto.id}>
                    <Link to={`/crypto/${crypto.id}`}>
                      <img src={crypto.image} alt={crypto.name} width={28} height={28} />
                      <span>
                        {crypto.name} ({crypto.symbol.toUpperCase()})
                      </span>
                      <span>${crypto.current_price.toLocaleString("en-US")}</span>
                    </Link>

                    {isCryptoId(crypto.id) && (
                      <button
                        type="button"
                        aria-pressed={isFav}
                        aria-label={
                          isFav
                            ? `Quitar ${crypto.name} de favoritos`
                            : `Marcar ${crypto.name} como favorito`
                        }
                        onClick={() => toggleFavorite(crypto.id as CryptoId)}
                      >
                        {isFav ? "★ Favorito" : "☆ Favorito"}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </main>
  );
}