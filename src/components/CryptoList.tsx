import React from 'react';
import { CryptoCard } from './CryptoCard';

// Definimos la interfaz aquí mismo para evitar conflictos de rutas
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

interface CryptoListProps {
  cryptos: Crypto[];
  selectedId?: string | null;
  onToggleSelect?: (id: string) => void;
}

export const CryptoList: React.FC<CryptoListProps> = ({ cryptos, selectedId, onToggleSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cryptos.map((crypto) => (
        <CryptoCard
          key={crypto.id} // Clave estable requerida por React
          crypto={crypto}
          isSelected={selectedId === crypto.id}
          onToggleSelect={onToggleSelect}
        />
      ))}
    </div>
  );
};