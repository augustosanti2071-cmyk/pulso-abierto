import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  useFavoritesStore,
  selectIsFavorite,
  selectToggleFavorite,
  type CryptoId
} from '../store/useFavoriteStore';

interface CryptoDetailData {
  id: string;
  name: string;
  symbol: string;
  current_price?: number;
  market_data?: {
    current_price?: { usd?: number };
    price_change_percentage_24h?: number;
  };
  price_change_percentage_24h?: number;
  image: { large: string };
  description: { en: string };
}

const SUPPORTED_IDS: CryptoId[] = ['bitcoin', 'ethereum', 'solana'];

function isCryptoId(value: string | undefined): value is CryptoId {
  return Boolean(value && SUPPORTED_IDS.includes(value as CryptoId));
}

export function CryptoDetail() {
  const { id } = useParams<{ id: string }>();
  const [crypto, setCrypto] = useState<CryptoDetailData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const validId: CryptoId = isCryptoId(id) ? id : 'bitcoin';
  const isFavorite = useFavoritesStore(selectIsFavorite(validId));
  const toggleFavorite = useFavoritesStore(selectToggleFavorite);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    fetch(`https://api.coingecko.com/api/v3/coins/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('La criptomoneda solicitada no existe o no es válida.');
        return res.json();
      })
      .then((data) => {
        setCrypto(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg font-medium text-gray-600">Cargando detalles...</p>
      </div>
    );
  }

  if (error || !crypto) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl text-center max-w-md">
          <h2 className="text-xl font-bold mb-2">Recurso no encontrado</h2>
          <p className="mb-4">{error || 'No se encontró la criptomoneda.'}</p>
          <Link
            to="/"
            className="inline-block px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition"
          >
            Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  const price = crypto.current_price ?? crypto.market_data?.current_price?.usd ?? 0;
  const variation24h =
    crypto.price_change_percentage_24h ?? crypto.market_data?.price_change_percentage_24h ?? 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <Link to="/" className="text-sm font-semibold text-blue-600 hover:underline mb-6 inline-block">
          ← Volver al listado
        </Link>
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <img src={crypto.image.large} alt={crypto.name} className="w-16 h-16 object-contain" />
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">{crypto.name}</h1>
              <span className="text-sm uppercase font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                {crypto.symbol}
              </span>
            </div>
          </div>

          {isCryptoId(id) && (
            <button
              type="button"
              aria-pressed={isFavorite}
              onClick={() => toggleFavorite(id)}
              className="px-4 py-2 rounded-lg border font-medium"
            >
              {isFavorite ? '★ Favorito' : '☆ Favorito'}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span className="text-sm text-gray-500 block">Precio Actual</span>
            <span className="text-2xl font-bold text-gray-900">${price.toLocaleString('en-US')} USD</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <span className="text-sm text-gray-500 block">Variación 24h</span>
            <span className={`text-xl font-bold ${variation24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {variation24h >= 0 ? '+' : ''}{variation24h.toFixed(2)}%
            </span>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Acerca de {crypto.name}</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            {crypto.description?.en ? crypto.description.en.split('. ')[0] + '.' : 'Sin descripción disponible.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CryptoDetail;