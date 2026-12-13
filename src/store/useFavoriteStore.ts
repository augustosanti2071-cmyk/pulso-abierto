import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CryptoId = "bitcoin" | "ethereum" | "solana";

interface FavoritesState {
  favoriteIds: CryptoId[];
  toggleFavorite: (id: CryptoId) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favoriteIds: [],

      toggleFavorite: (id) =>
        set((state) => {
          const exists = state.favoriteIds.includes(id);
          return {
            favoriteIds: exists
              ? state.favoriteIds.filter((item) => item !== id)
              : [...state.favoriteIds, id],
          };
        }),

      clearFavorites: () => set({ favoriteIds: [] }),
    }),
    {
      name: "pulso-abierto-favorites",
      partialize: (state) => ({ favoriteIds: state.favoriteIds }),
    }
  )
);

export const selectFavoriteIds = (state: FavoritesState) => state.favoriteIds;
export const selectToggleFavorite = (state: FavoritesState) => state.toggleFavorite;
export const selectIsFavorite = (id: CryptoId) => (state: FavoritesState) =>
  state.favoriteIds.includes(id);
export const selectFavoritesCount = (state: FavoritesState) =>
  state.favoriteIds.length;