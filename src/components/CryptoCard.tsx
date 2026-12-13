import React from 'react';
import { Link } from 'react-router-dom';

// Definimos el tipo aquí mismo para evitar errores de rutas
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

interface CryptoCardProps {
  crypto: Crypto;
  onToggleSelect?: (id: string) => void;
  isSelected?: boolean;
}

export const CryptoCard: React.FC<CryptoCardProps> = ({ crypto, onToggleSelect, isSelected }) => {
  const isPositive = crypto.price_change_percentage_24h >= 0;

  return (
    <article className={`p-4 rounded-xl border transition-all bg-white shadow-sm hover:shadow-md ${
      isSelected ? 'border-blue-500 ring-2 ring-blue-100' : 'border-gray-200'
    }`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <img src={crypto.image} alt={crypto.name} className="w-10 h-10 object-contain" />
          <div>
            <h3 className="font-bold text-gray-800">{crypto.name}</h3>
            <span className="text-xs uppercase font-semibold text-gray-500">{crypto.symbol}</span>
          </div>
        </div>
        
        {onToggleSelect && (
          <button
            onClick={() => onToggleSelect(crypto.id)}
            className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${
              isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isSelected ? 'Seleccionada' : 'Marcar'}
          </button>
        )}
      </div>

      <div className="flex justify-between items-baseline mb-4">
        <span className="text-lg font-bold text-gray-900">
          ${crypto.current_price.toLocaleString('en-US')} USD
        </span>
        <span className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{crypto.price_change_percentage_24h.toFixed(2)}%
        </span>
      </div>

      <Link
        to={`/criptomonedas/${crypto.id}`}
        className="block w-full text-center py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
      >
        Ver detalle completo
      </Link>
    </article>
  );
};